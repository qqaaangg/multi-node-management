import { NextFunction, Request, Response } from 'express';
import { GitRequest } from "@interfaces/gits.interface";
import { Container } from "typedi";
import { SkypeService } from "@services/skype.service";
import { AutotestService } from "@services/autotest.service";

export class AutotestController {
    public autotestService = Container.get(AutotestService);

    public test = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const gitRequest: GitRequest = req.body;

            await this.autotestService.test();

            res.status(201).json({ data: {}, message: 'test' });
        } catch (error) {
            next(error);
        }
    };
}
