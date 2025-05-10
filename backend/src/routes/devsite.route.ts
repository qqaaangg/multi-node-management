import { Router } from 'express';
import { Rdsm2Controller } from '@controllers/devsite.controller';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { UpdateJob } from '@middlewares/updateJenkins.middleware';
import { CreateRdsm2DTO, UpdateRdsm2DTO, ActionRdsm2DTO } from '@dtos/devsite.dto';

export class DevsiteRoute implements Routes {
  public path = '/devsite';
  public router = Router();
  public rdsm2 = new Rdsm2Controller();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}/rdsm2`, this.rdsm2.getDevsites);
    this.router.post(`${this.path}/rdsm2`, UpdateJob('rdsm2'), ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.createNew);
    this.router.post(`${this.path}/rdsm2/access`, UpdateJob('rdsm2'), ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.createAccess);
    this.router.put(`${this.path}/rdsm2/update`, UpdateJob('rdsm2'), ValidationMiddleware(UpdateRdsm2DTO), this.rdsm2.update);
    this.router.put(`${this.path}/rdsm2/start`, UpdateJob('rdsm2'), ValidationMiddleware(ActionRdsm2DTO), this.rdsm2.start);
    this.router.put(`${this.path}/rdsm2/stop`, UpdateJob('rdsm2'), ValidationMiddleware(ActionRdsm2DTO), this.rdsm2.stop);
    this.router.delete(`${this.path}/rdsm2/delete`, UpdateJob('rdsm2'), ValidationMiddleware(ActionRdsm2DTO), this.rdsm2.delete);
  }
}
