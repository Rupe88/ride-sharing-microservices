import { Response, Request, NextFunction } from 'express';
import jwt, { decode, JwtPayload } from 'jsonwebtoken';

import User, { IUser } from '../model/User.js';
import catchAsyncError from './catchAsyncError.js';

export interface AuthenticatedRequest extends Request {
  user?: IUser | null;
}

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Unauthorized no auth header' });
      return;
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      res.status(401).json({ message: ' no token' });
      return;
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as JwtPayload;
    if (!decoded || !decoded.user) {
      res.status(401).json({ message: 'Unauthorized invalid token' });
      return;
    }

    req.user = decoded.user as IUser;
    next();
  } catch (error) {
    res.status(500).json({
      message: 'Please login JWT Error',
      error,
    });
  }
};

const allowedRoles = ['customer', 'rider', 'seller'] as const;

type Role = (typeof allowedRoles)[number];

export const roleMiddleware=catchAsyncError(async(req:AuthenticatedRequest, res:Response)=>{

    if(!req.user?._id){
        res.status(401).json({message:'Unauthorized no user'})
        return;
    }

    const {role}=req.body as {role:Role};

    if(!allowedRoles.includes(role)){
        res.status(400).json({message:'Invalid role'})
        return;
    }

    const user =await User.findByIdAndUpdate(req.user._id,{role},{new:true});
    if(!user){
        res.status(404).json({message:'User not found'})
        return;

    }

    const token =jwt.sign({user},process.env.JWT_SECRET as string,{expiresIn:'15d'
    })
    
    res.status(200).json({
        message:'Role updated successfully',
        token,
        user,
    })




})


export const fetchProfile=catchAsyncError(async(req:AuthenticatedRequest, res:Response)=>{

    const user =req.user;
    if(!user){
        return res.status(401).json({message:'Unauthorized no user'})
    }
    res.status(200).json({message:'Profile fetched successfully', user})
})
