import jwt from 'jsonwebtoken';
export function authenticate(req,res,next) {
  const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Debes iniciar sesión.' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { return res.status(401).json({ message: 'Sesión inválida o expirada.' }); }
}
export const allowRoles = (...roles) => (req,res,next) => roles.includes(req.user?.rol) ? next() : res.status(403).json({ message: 'No tienes permisos para esta acción.' });
