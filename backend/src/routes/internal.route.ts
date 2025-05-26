import { Router } from 'express';
import { GitController } from '@controllers/git.controller';
import { AutotestController } from '@controllers/autotest.controller';
import { Routes } from '@interfaces/routes.interface';

export class InternalRoute implements Routes {
    public router = Router();
    public gitController = new GitController();
    public autotestController = new AutotestController();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.post('/test', this.autotestController.test);
        this.router.post('/log', this.gitController.log);
        this.router.post('/bitbucket/info', this.gitController.info);
        this.router.post('/bitbucket/get-revert-hash', this.gitController.getRevertHash);
        this.router.post('/bitbucket/merge', this.gitController.merge);
        this.router.post('/bitbucket/revert', this.gitController.revert);
        this.router.post('/bitbucket/golive', this.gitController.golive);
        this.router.post('/bitbucket/gostaging', this.gitController.gostaging);
    }
}
