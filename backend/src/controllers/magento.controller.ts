import { Controller, Param, Get, UseBefore } from 'routing-controllers';
import { Container } from 'typedi';
import { Version, Module } from '@interfaces/magento.interface';
import { VersionService, ModuleService } from '@services/magento.service';
import { OpenAPI } from 'routing-controllers-openapi';
import { AuthMiddleware } from '@middlewares/auth.middleware';

@Controller()
export class MagentoController {
  public path = '/magento'
  public version = Container.get(VersionService);
  public module = Container.get(ModuleService);

  @Get('/magento/versions/:type')
  @OpenAPI({ summary: 'Return a list of magento version' })
  // @UseBefore(AuthMiddleware)
  async getVersions(@Param('type') type: string) {
    const findAll: Version[] = await this.version.findAll(type);
    return { data: findAll, message: 'findAllVersion' };
  }

  @Get('/magento/modules')
  @OpenAPI({ summary: 'Return a list of module' })
  async getModule() {
    const findAll: Module[] = await this.module.findAll();
    return { data: findAll, message: 'findAllModule' };
  }

  // test fuction
  // @Get('/magento/module/details')
  // @OpenAPI({ summary: 'Get module repository info from GitLab' })
  // async getModuleInfo() {
  //   return getXGitlabModuleInfo('package_m2_magento2-catalog-permission', 'http_url_to_repo')
  // }

  @Get('/magento/module/:id')
  @OpenAPI({ summary: 'Return a module by id' })
  async getModuleById(@Param('id') moduleId: number) {
    const findOne: Module = await this.module.findById(moduleId);
    return { data: findOne, message: 'findOneModule' };
  }
}
