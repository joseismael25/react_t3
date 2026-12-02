import jwt from 'jsonwebtoken';
import { getJwtSecret } from '../config/env.js';

export function authenticate(req, res, next) {
  const authorization = req.headers.authorization || '';
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice(7).trim()
    : null;

  if (!token) {
    return res.status(401).json({ message: 'Debes iniciar sesión.' });
  }

  try {
    req.user = jwt.verify(token, getJwtSecret());
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Sesión inválida o expirada.' });
  }
}

export const allowRoles = (...roles) => (req, res, next) => {
  if (roles.includes(req.user?.rol)) return next();
  return res.status(403).json({ message: 'No tienes permisos para esta acción.' });
};
