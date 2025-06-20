import { Router } from 'express';
import { ShopifyAppController } from '@controllers/shopify.controller';
import { Routes } from '@interfaces/routes.interface';
import { AuthMiddleware } from '@middlewares/auth.middleware';

export class AppRoute implements Routes {
  public path = '/shopify-app/';
  public router = Router();
  public shopifyApp = new ShopifyAppController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}`, AuthMiddleware, this.shopifyApp.getAppList);
    this.router.post(`${this.path}create`, AuthMiddleware, this.shopifyApp.setupDevsite);
    this.router.post(`${this.path}/devsites`, AuthMiddleware, this.shopifyApp.listDevsite);
  }
}
