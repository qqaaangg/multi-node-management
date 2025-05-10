import { Router } from 'express';
import { Demom2Controller } from '@controllers/demom2.controller';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { CreateDemom2DTO, UpdateDemom2DTO, BackupDemom2DTO, ResetDemom2DTO, DeleteDemom2DTO } from '@dtos/demom2.dto';

export class DevsiteRoute implements Routes {
  public path = '/demo';
  public router = Router();
  public demom2 = new Demom2Controller();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}`, this.demom2.getDemos);
    this.router.post(`${this.path}`, ValidationMiddleware(CreateDemom2DTO), this.demom2.create);
    this.router.put(`${this.path}/update`, ValidationMiddleware(UpdateDemom2DTO), this.demom2.update);
    this.router.put(`${this.path}/backup`, ValidationMiddleware(BackupDemom2DTO), this.demom2.backup);
    this.router.put(`${this.path}/reset`, ValidationMiddleware(ResetDemom2DTO), this.demom2.reset);
    this.router.delete(`${this.path}/delete`, ValidationMiddleware(DeleteDemom2DTO), this.demom2.delete);
  }
}
