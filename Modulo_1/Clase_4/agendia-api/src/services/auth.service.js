import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import { ErrorHttp } from '../lib/error-http.js';
import { exigirTexto } from '../lib/validaciones.js';

const RONDAS = 10;

function sinContrasena(usuario) {
  return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo };
}

export async function registrar(datos = {}) {
  exigirTexto(datos, 'nombre');
  exigirTexto(datos, 'correo');
  if (typeof datos.contrasena !== 'string' || datos.contrasena.length < 8) {
    throw new ErrorHttp(400, 'La contraseña debe tener al menos 8 caracteres');
  }

  const existe = await prisma.usuario.findUnique({ where: { correo: datos.correo } });
  if (existe) throw new ErrorHttp(409, 'Ya existe una cuenta con ese correo');

  const contrasena = await bcrypt.hash(datos.contrasena, RONDAS);
  const usuario = await prisma.usuario.create({
    data: { nombre: datos.nombre, correo: datos.correo, contrasena },
  });
  return sinContrasena(usuario);
}

export async function ingresar(datos = {}) {
  const usuario = await prisma.usuario.findUnique({ where: { correo: String(datos.correo ?? '') } });
  const coincide = usuario && (await bcrypt.compare(String(datos.contrasena ?? ''), usuario.contrasena));
  if (!coincide) throw new ErrorHttp(401, 'Correo o contraseña incorrectos');

  const token = jwt.sign({ sub: usuario.id, nombre: usuario.nombre }, process.env.JWT_SECRET, {
    expiresIn: '8h',
  });
  return { token };
}

export async function buscarPorId(id) {
  const usuario = await prisma.usuario.findUnique({ where: { id } });
  if (!usuario) throw new ErrorHttp(404, 'La cuenta ya no existe');
  return sinContrasena(usuario);
}