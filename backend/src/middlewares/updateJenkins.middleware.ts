import { resetJobConfiguration } from '@utils/jenkins';
import { NextFunction, Response } from 'express';
import {HttpException} from '@exceptions/httpException';
import { RequestWithUser } from '@interfaces/auth.interface';

export const UpdateJob = async (job: string, next: NextFunction) => {
    if (!['rdsm2', 'demom2', 'composer'].includes(job)) {
        
        next(new HttpException(404, 'Invalid job name.'));
    }
    await resetJobConfiguration(job);
    next();
};
