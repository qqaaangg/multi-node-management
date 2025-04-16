import { Controller, Param, Body, Get, Post, Put, Delete, HttpCode, UseBefore } from 'routing-controllers';
import { Container } from 'typedi';
import { Version, Module } from '@interfaces/magento.interface';
import { VersionService, ModuleService } from '@services/magento.service';
import { OpenAPI } from 'routing-controllers-openapi';
// import { CreateVersionDto } from '@dtos/versions.dto';
import { ValidationMiddleware } from '@middlewares/validation.middleware';

@Controller()
export class MagentoController {
  public path = '/magento'
  public version = Container.get(VersionService);
  public module = Container.get(ModuleService);

  @Get('/magento/versions')
  @OpenAPI({ summary: 'Return a list of magento version' })
  async getVersions() {
    const findAll: Version[] = await this.version.findAll();
    return { data: findAll, message: 'findAllVersion' };
  }

  @Get('/magento/modules')
  @OpenAPI({ summary: 'Return a list of module' })
  async getModules() {
    const findAll: Module[] = await this.module.findAll();
    return { data: findAll, message: 'findAllModule' };
  }

  // @Post('/versions')
  // @HttpCode(201)
  // @UseBefore(ValidationMiddleware(CreateVersionDto))
  // @OpenAPI({ summary: 'Add a new magento version' })
  // async createUser(@Body()  formData: Version) {
  //   const createVersionData: Version = await this.version.createUser( formData);
  //   return { data: createVersionData, message: 'created' };
  // }

  // @Delete('/versions/:id')
  // @OpenAPI({ summary: 'Delete a magento version' })
  // async deleteUser(@Param('id') versionId: number) {
  //   const deleteUserData: Version[] = await this.version.deleteUser(versionId);
  //   return { data: deleteUserData, message: 'deleted' };
  // }
}
