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
    this.router.get(`${this.path}/module/:id(\\d+)`, this.magento.getModuleById);
    // this.router.get(`${this.path}/module/details`, this.magento.getModuleInfo); // test function
  }
}
