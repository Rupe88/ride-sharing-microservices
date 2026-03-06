import { Request, Response, NextFunction, RequestHandler } from 'express';

const catchAsyncError = (handler: RequestHandler): RequestHandler => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      console.error('Error in async handler:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  };
};

export default catchAsyncError;
