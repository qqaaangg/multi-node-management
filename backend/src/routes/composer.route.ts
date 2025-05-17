import { Router } from 'express';
import { ComposerController } from '@controllers/composer.controller';
import { Routes } from '@interfaces/routes.interface';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { ValidationMiddleware } from '@middlewares/validation.middleware';

export class ComposerRoute implements Routes {
  public path = '/composer/';
  public router = Router();
  public composer = new ComposerController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(`${this.path}build`, AuthMiddleware, this.composer.buildComposer);
    this.router.post(`${this.path}package`, AuthMiddleware, this.composer.buildPackage);
    this.router.get(`${this.path}show/:code(\\d+)`, AuthMiddleware, this.composer.showPackage);
    this.router.get(`${this.path}download`, AuthMiddleware, this.composer.downloadPackage);
  }
}
