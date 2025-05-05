import { Router } from 'express';
import { Rdsm2Controller } from '@controllers/devsite.controller';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { CreateRdsm2DTO } from '@dtos/devsite.dto';

export class DevsiteRoute implements Routes {
  public path = '/devsite';
  public router = Router();
  public rdsm2 = new Rdsm2Controller();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}/rdsm2`, this.rdsm2.getDevsites);
    this.router.post(`${this.path}/rdsm2`, ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.createNew);
    this.router.post(`${this.path}/rdsm2/access`, ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.createAccess);
    this.router.put(`${this.path}/rdsm2/update`, ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.update);
    this.router.put(`${this.path}/rdsm2/start`, ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.start);
    this.router.put(`${this.path}/rdsm2/stop`, ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.stop);
    this.router.delete(`${this.path}/rdsm2/delete`, ValidationMiddleware(CreateRdsm2DTO), this.rdsm2.delete);
    // this.router.get(`${this.path}/modules`, this.magento.getModules);
    // this.router.get(`${this.path}/:id(\\d+)`, this.magento.getUserById);
    // this.router.put(`${this.path}/:id(\\d+)`, ValidationMiddleware(CreateUserDto, true), this.magento.updateUser);
    // this.router.delete(`${this.path}/:id(\\d+)`, this.magento.deleteUser);
  }
}
