import * as authService from '../services/auth.service.js';

export async function registro(req, res) {
  const usuario = await authService.registrar(req.body);
  res.status(201).json(usuario);
}

export async function login(req, res) {
  res.json(await authService.ingresar(req.body));
}

export async function yo(req, res) {
  res.json(await authService.buscarPorId(req.usuarioId));
}