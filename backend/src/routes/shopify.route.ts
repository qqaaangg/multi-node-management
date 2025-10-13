import { Router } from 'express';
import { ShopifyAppController } from '@controllers/shopify.controller';
import { Routes } from '@interfaces/routes.interface';
import { AuthMiddleware } from '@middlewares/auth.middleware';

export class ShopifyRoute implements Routes {
  public path = '/shopify-app';
  public router = Router();
  public shopifyApp = new ShopifyAppController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}`, AuthMiddleware, this.shopifyApp.getAppList);
    this.router.get(`${this.path}/devsites`, AuthMiddleware, this.shopifyApp.listDevsite);
    this.router.post(`${this.path}/devsite/create`, AuthMiddleware, this.shopifyApp.setupDevsite);
    this.router.put(`${this.path}/devsite/update`, AuthMiddleware, this.shopifyApp.updateDevsite);
    this.router.put(`${this.path}/devsite/start`, AuthMiddleware, this.shopifyApp.startDevsite);
    this.router.put(`${this.path}/devsite/stop`, AuthMiddleware, this.shopifyApp.stopDevsite);
    this.router.delete(`${this.path}/devsite/delete`, AuthMiddleware, this.shopifyApp.deleteDevsite);

    // Shopify App - Search N Filter
    this.router.get(`${this.path}/snf/store-index`, AuthMiddleware, this.shopifyApp.generateListStoreIndexSize);
    this.router.put(`${this.path}/snf/go-live`, AuthMiddleware, this.shopifyApp.goLive);
  }
}
