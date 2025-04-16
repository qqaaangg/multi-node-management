import { Router } from 'express';
import { DevsiteController } from '@controllers/devsite.controller';
import { Routes } from '@interfaces/routes.interface';
// import { CreateUserDto } from '@dtos/magentos.dto';
// import { ValidationMiddleware } from '@middlewares/validation.middleware';

export class DevsiteRoute implements Routes {
  public path = '/devsite';
  public router = Router();
  public devsite = new DevsiteController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}/rdsm2`, this.devsite.getList);
    // this.router.get(`${this.path}/modules`, this.magento.getModules);
    // this.router.get(`${this.path}/:id(\\d+)`, this.magento.getUserById);
    // this.router.post(`${this.path}`, ValidationMiddleware(CreateUserDto), this.magento.createUser);
    // this.router.put(`${this.path}/:id(\\d+)`, ValidationMiddleware(CreateUserDto, true), this.magento.updateUser);
    // this.router.delete(`${this.path}/:id(\\d+)`, this.magento.deleteUser);
  }
}
