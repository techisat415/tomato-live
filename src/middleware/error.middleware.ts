import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../shared/errors/app-error.js';

export function errorMiddleware(err: Error, req: Request, res: Response, next: NextFunction){
    if(res.headersSent){
        return next(err);
    }

    if(err instanceof ZodError){
        return res.status(400).json({
            success: false,
            error: {
                code: 'VALIDATION_ERROR',
                message: 'Invalid request data',
                details: err.issues,

            }
        });
    }

    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            success: false,
            error: {
                code: err.code,
                message: err.message
            }
        });
    }

    console.error(err);

    return res.status(500).json({
        success: false,
        error: {
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Something went wrong on the server'
        }
    })
}