import jwt from 'jsonwebtoken';
import { ErrorHttp } from '../lib/error-http.js';

export function requiereSesion(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');
  if (tipo !== 'Bearer' || !token) {
    throw new ErrorHttp(401, 'Necesitas iniciar sesión');
  }

  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET);
    req.usuarioId = datos.sub;
    next();
  } catch {
    throw new ErrorHttp(401, 'Tu sesión venció o no es válida. Vuelve a ingresar');
  }
}