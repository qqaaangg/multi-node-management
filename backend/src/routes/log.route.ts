import { Router } from 'express';
import { LogController } from '@controllers/log.controller';
import { CreateLogDto } from '@dtos/log.dto';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';

export class LogRoute implements Routes {
  public path = '/log';
  public router = Router();
  public log = new LogController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}s/:category(\\d+)`, this.log.getLogs);
    this.router.post(`${this.path}`, ValidationMiddleware(CreateLogDto), this.log.createLog);
  }
}
