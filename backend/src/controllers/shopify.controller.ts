import { Container } from 'typedi';
import { OpenAPI } from 'routing-controllers-openapi';
import { ShopifyApp, ShopifyDev } from '@interfaces/shopify.interface';
import { ShopifyAppService } from '@services/shopify.service';
import { Controller,UseBefore, Get, Post, Delete, Put, HttpCode, Body, QueryParam } from 'routing-controllers';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { getLatestBuildId, checkJobParameterization } from '@utils/jenkins';
import { logger } from '@/utils/logger';

@Controller()
export class ShopifyAppController {
  public app = Container.get(ShopifyAppService);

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
  async setupDevsite(@Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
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
  async updateDevsite(@Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    const devsite = await this.app.updateDevsite(rawData);
    return { data: devsite, message: 'updated' };
  }

  @Put('/shopify-app/devsite/start')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Start shopify devsite' })
  async startDevsite(@Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    const devsite = await this.app.startDevsite(rawData);
    return { data: devsite, message: 'started' };
  }

  @Put('/shopify-app/devsite/stop')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Stop shopify devsite' })
  async stopDevsite(@Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    const devsite = await this.app.stopDevsite(rawData);
    return { data: devsite, message: 'stopped' };
  }

  @Delete('/shopify-app/devsite/delete')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Delete devsite' })
  async deleteDevsite(@Body() rawData) {
    await checkJobParameterization('shopify');
    rawData.latestBuild = await getLatestBuildId('shopify');
    const devsite = await this.app.deleteDevsite(rawData);
    return { data: devsite, message: 'deleted' };
  }
}
