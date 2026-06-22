import { Request, Response, NextFunction } from 'express';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Missing token header.' });
    }
    
    // TODO: Verify JWT secret signature with jwt.verify()
    // const token = authHeader.split(' ')[1];
    
    return next();
  } catch (error: any) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid token verification.' });
  }
};
export default requireAuth;
