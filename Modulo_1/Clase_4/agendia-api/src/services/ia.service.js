import { GoogleGenAI } from '@google/genai';
import { ErrorHttp } from '../lib/error-http.js';
import * as citasService from './citas.service.js';
import * as serviciosService from './servicios.service.js';

const MODELO = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const INSTRUCCIONES_RECORDATORIO = [
  'Eres el asistente de recepción de Huellitas Spa Canino, un spa para perros en Bogotá.',
  'Tu tarea: escribir el recordatorio de WhatsApp de una cita para el dueño del perro.',
  'Usa solo los datos que te entregan. No inventes precios, promociones ni horarios.',
  'Formato: máximo 3 frases, en español de Colombia, tono cálido, tuteando y con un solo emoji.',
  'Termina pidiendo que responda SÍ para confirmar.',
].join('\n');

const INSTRUCCIONES_DESCRIPCION = [
  'Eres el redactor comercial de Huellitas Spa Canino, un spa para perros en Bogotá.',
  'Tu tarea: escribir la descripción de un servicio para el catálogo que ven los clientes.',
  'Usa solo los datos que te entregan. No inventes precios, descuentos ni beneficios médicos.',
  'Formato: un solo párrafo de máximo 40 palabras, en español de Colombia, sin emojis.',
].join('\n');

function fechaLegible(fecha) {
  return fecha.toLocaleString('es-CO', { timeZone: 'America/Bogota', dateStyle: 'full', timeStyle: 'short' });
}

async function pedirAlModelo(instrucciones, datos) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Falta configurar GEMINI_API_KEY en las variables de entorno.');
  }

  const cliente = new GoogleGenAI({
    apiKey,
    httpOptions: { timeout: 15 * 1000 },
  });
  const respuesta = await cliente.models.generateContent({
    model: MODELO,
    contents: datos,
    config: { systemInstruction: instrucciones },
  });

  const texto = respuesta.text?.trim();
  if (!texto) {
    throw new Error('La IA respondió un texto vacío');
  }
  return texto;
}

async function generarTexto(instrucciones, datos) {
  try {
    return await pedirAlModelo(instrucciones, datos);
  } catch (err) {
    const mensaje = err instanceof Error ? err.message : String(err);
    console.error(`La IA no respondió: ${mensaje}`);
    throw new ErrorHttp(503, 'El asistente de IA no está disponible ahora. Agendia sigue funcionando: intenta de nuevo en unos minutos.');
  }
}

export async function recordatorioDeCita(valorId) {
  const cita = await citasService.buscarPorId(valorId);
  if (cita.estado === 'CANCELADA') {
    throw new ErrorHttp(409, `La cita ${cita.id} está cancelada: no necesita recordatorio`);
  }
  const servicio = await serviciosService.buscarPorId(cita.servicioId);
  const datos = [
    `Cliente: ${cita.clienteNombre}`,
    `Servicio: ${servicio.nombre} (${servicio.duracionMin} minutos)`,
    `Fecha y hora: ${fechaLegible(cita.fechaHora)}`,
    `Groomer: ${cita.profesional}`,
  ].join('\n');
  const mensaje = await generarTexto(INSTRUCCIONES_RECORDATORIO, datos);
  return { citaId: cita.id, telefono: cita.clienteTelefono, mensaje };
}

export async function descripcionDeServicio(valorId) {
  const servicio = await serviciosService.buscarPorId(valorId);
  const datos = [
    `Servicio: ${servicio.nombre}`,
    `Duración: ${servicio.duracionMin} minutos`,
    `Precio: ${servicio.precio} pesos`,
  ].join('\n');
  const descripcion = await generarTexto(INSTRUCCIONES_DESCRIPCION, datos);
  return serviciosService.guardarDescripcion(servicio.id, descripcion);
}