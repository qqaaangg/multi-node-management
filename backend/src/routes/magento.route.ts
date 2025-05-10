import { Router } from 'express';
import { MagentoController } from '@controllers/magento.controller';
import { Routes } from '@interfaces/routes.interface';
// import { CreateUserDto } from '@dtos/magentos.dto';
// import { ValidationMiddleware } from '@middlewares/validation.middleware';

export class MagentoRoute implements Routes {
  public path = '/magento';
  public router = Router();
  public magento = new MagentoController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}/versions/:type(\\d+)`, this.magento.getVersions);
    this.router.get(`${this.path}/modules`, this.magento.getModules);
    this.router.get(`${this.path}/module/details`, this.magento.getModuleInfo);
    this.router.get(`${this.path}/module/:id(\\d+)`, this.magento.getModuleById);
    // this.router.get(`${this.path}/:id(\\d+)`, this.magento.getUserById);
    // this.router.post(`${this.path}`, ValidationMiddleware(CreateUserDto), this.magento.createUser);
    // this.router.put(`${this.path}/:id(\\d+)`, ValidationMiddleware(CreateUserDto, true), this.magento.updateUser);
    // this.router.delete(`${this.path}/:id(\\d+)`, this.magento.deleteUser);
  }
}
