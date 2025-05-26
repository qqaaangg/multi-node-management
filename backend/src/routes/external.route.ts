import { Router } from 'express';
import { PostController } from '@controllers/post.controller';
import { AutotestController } from '@controllers/autotest.controller';
import { Routes } from '@interfaces/routes.interface';
import { n8nMiddleware } from "@middlewares/n8n.middleware";

export class ExternalRoute implements Routes {
    public router = Router();
    public controller = new PostController();
    public externalController = new AutotestController();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`/callback/:project`, this.controller.actionCallback)
        this.router.post(`/callback/:project`, this.controller.actionCallback)
        this.router.post(`/n8n/cook/balance`, n8nMiddleware, this.externalController.updateCookBalance)
    }
}
