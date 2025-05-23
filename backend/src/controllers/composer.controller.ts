import { Container } from 'typedi';
import { ComposerService } from '@services/composer.service';
import { ModuleService } from '@services/magento.service';
import { Controller, Get, Body, Post, UseBefore, HttpCode, Param, QueryParam, Res } from 'routing-controllers';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { Response } from 'express';
import { logger } from '@/utils/logger';
import fs from 'fs';
import path from 'path';

@Controller()
export class ComposerController {
  public composer = Container.get(ComposerService);
  public moduleService = Container.get(ModuleService);

  @Post('/composer/build')
  @UseBefore(AuthMiddleware)
  @HttpCode(201)
  async buildComposer(@Body() composerData) {
    const { moduleId, userId } = composerData;
    const result = await this.composer.build({ moduleId, userId });

    return { data: result, message: 'built' };
  }

  @Get('/composer/show/:id/:freeModule')
  @UseBefore(AuthMiddleware)
  async showPackage(@Param('id') moduleId: number, @Param('freeModule') freeModule: number) {
    const listPackage = await this.composer.showPackage(moduleId, freeModule);
    return { data: listPackage, message: 'shown' };
  }

  @Post('/composer/package')
  @UseBefore(AuthMiddleware)
  async buildPackage(@Body() packageData) {
    const listPackage = await this.composer.buildPackage(
      packageData.id,
      packageData.version,
      packageData.userId,
      packageData.freeModule
    );

    return { data: listPackage, message: 'built' };
  }

  @Get('/composer/download/:moduleId/:fileName')
  @UseBefore(AuthMiddleware)
  async downloadPackage(@Param('moduleId') moduleId: number, @Param('fileName') fileName: string, @Res() response: Response) {
    try {
      const moduleItem = await this.moduleService.findById(moduleId);
      const prefixPath = moduleItem.name.toLowerCase().replace(/\s+/g, '_');
      const filePath = path.join(process.cwd(), 'private', 'download', 'module-package', prefixPath, fileName);
      if (!fs.existsSync(path.join(filePath, fileName))) {
        throw new Error('File not found');
      }
      const stat = fs.statSync(filePath);
      response.download(`/${fileName}`, filePath, {
        dotfiles: "allow",
        headers: {
          'Content-Type': 'application/zip',
          'Content-Length': stat.size,
          'Content-Encoding': 'identity'
        }
      }, async (err) => {
        if (err) {
          logger.error('Error downloading file:', err);
        } else {
          logger.info('File downloaded successfully');
        }
      });
    } catch (error) {
      logger.error(JSON.stringify(error));
    } finally {
      response.end();
    } 
  }
}
