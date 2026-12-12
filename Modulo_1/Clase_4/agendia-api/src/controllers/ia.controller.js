import * as iaService from '../services/ia.service.js';

export async function generarRecordatorio(req, res) {
  res.json(await iaService.recordatorioDeCita(req.params.id));
}

export async function generarDescripcion(req, res) {
  res.json(await iaService.descripcionDeServicio(req.params.id));
}