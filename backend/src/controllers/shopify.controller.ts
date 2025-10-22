import { Container } from 'typedi';
import { OpenAPI } from 'routing-controllers-openapi';
import { ShopifyApp, ShopifyDev } from '@interfaces/shopify.interface';
import { RequestWithUser } from '@interfaces/auth.interface';
import { ShopifyAppService } from '@services/shopify.service';
import { SnfService } from '@services/shopify-app/snf.service';
import { Controller,UseBefore, Get, Post, Delete, Put, HttpCode, Body, QueryParam, Req } from 'routing-controllers';
import { AuthMiddleware, PermissionMiddleware, AccountType } from '@middlewares/auth.middleware';
import { getLatestBuildId, checkJobParameterization } from '@utils/jenkins';
import { logger } from '@/utils/logger';

@Controller()
export class ShopifyAppController {
  public app = Container.get(ShopifyAppService);
  public appSnf = Container.get(SnfService);

  @Get('/shopify-app')
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Return a list of app' })
  async getAppList() {
    const findAll: ShopifyApp[] = await this.app.findAll();
    return { data: findAll, message: 'findAllApp' };
  }

  @Post('/shopify-app/devsite/create')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Setup app' })
  async setupDevsite(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    rawData.user_id = req.user.id;
    const createRdsm2 = await this.app.setupDevsite(rawData);
    return { data: createRdsm2, message: 'created' };
  }

  @Get('/shopify-app/devsites')
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Return a list of app' })
  async listDevsite(@QueryParam('active') active?: number) {
    const findAll: ShopifyDev[] = await (active === 1 ? this.app.findAllActive() : this.app.findAllDevsite());
    return { data: findAll, message: 'findAllDevsite' };
  }

  @Put('/shopify-app/devsite/update')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Update shopify devsite' })
  async updateDevsite(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    rawData.userId = req.user.id;
    const devsite = await this.app.updateDevsite(rawData);
    return { data: devsite, message: 'updated' };
  }

  @Put('/shopify-app/devsite/start')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Start shopify devsite' })
  async startDevsite(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    rawData.userId = req.user.id;
    const devsite = await this.app.startDevsite(rawData);
    return { data: devsite, message: 'started' };
  }

  @Put('/shopify-app/devsite/stop')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Stop shopify devsite' })
  async stopDevsite(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    rawData.userId = req.user.id;
    const devsite = await this.app.stopDevsite(rawData);
    return { data: devsite, message: 'stopped' };
  }

  @Delete('/shopify-app/devsite/delete')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Delete devsite' })
  async deleteDevsite(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    rawData.userId = req.user.id;
    const devsite = await this.app.deleteDevsite(rawData);
    return { data: devsite, message: 'deleted' };
  }

  // Shopify App - Search N Filter
  @Get('/shopify-app/snf/store-index')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Generate Index Size Per Store' })
  async generateListStoreIndexSize(@Req() req: RequestWithUser) {
    const rawData: any = {};
    await checkJobParameterization('Search%20N%20Filter');
    rawData.jenkinsBuildId = await getLatestBuildId('Search%20N%20Filter');
    rawData.userId = req.user.id;
    const createRdsm2 = await this.appSnf.generateIndexPreStore(rawData);
    return { data: createRdsm2, message: 'done' };
  }

  @Put('/shopify-app/snf/go-live')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.LEADER))
  @OpenAPI({ summary: 'Go Live' })
  async goLive(@Req() req: RequestWithUser) {
    const rawData: any = {};
    await checkJobParameterization('Search%20N%20Filter');
    rawData.jenkinsBuildId = await getLatestBuildId('Search%20N%20Filter');
    rawData.userId = req.user.id;
    const createRdsm2 = await this.appSnf.goLive(rawData);
    return { data: createRdsm2, message: 'updated' };
  }
}
