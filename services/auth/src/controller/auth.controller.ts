import { Request, Response } from 'express';
import User from '../model/User.js';
import jwt from 'jsonwebtoken';
import axios from 'axios';
import catchAsyncError from '../middlewares/catchAsyncError.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';
import { oauth2Client } from '../config/google.config.js';
export const login = catchAsyncError(async (req: Request, res: Response) => {

  try {
    const {code}=req.body;
    if(!code){
        return res.status(400).json({message:'Authorization code is required'})
    }
    const googleResponse=await oauth2Client.getToken(code);
    oauth2Client.setCredentials(googleResponse.tokens);

    const userRes =await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleResponse.tokens.access_token}`);
    const { email, name, picture } = userRes.data;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        image: picture,
      });
    }

    const token = jwt.sign({ user }, process.env.JWT_SECRET as string, {
      expiresIn: '15d',
    });

    res.status(200).json({
      message: 'Login successful',
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: 'Internal Server Error',
    });
  }
});

