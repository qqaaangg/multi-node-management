import { Container } from 'typedi';
import { ComposerService } from '@services/composer.service';
import { ModuleService } from '@services/magento.service';
import { Controller, Get, Body, Post, UseBefore, HttpCode, QueryParam, Param, Res } from 'routing-controllers';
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

  @Get('/composer/show/:id')
  @UseBefore(AuthMiddleware)
  async showPackage(@Param('id') moduleId: number) {
    const listPackage = await this.composer.showPackage(moduleId);
    return { data: listPackage, message: 'shown' };
  }

  @Post('/composer/package')
  @UseBefore(AuthMiddleware)
  async buildPackage(@Body() packageData) {
    const listPackage = await this.composer.buildPackage(packageData.id, packageData.version, packageData.userId);
    
    return { data: listPackage, message: 'built' };
  }

   @Get('/composer/download')
   @UseBefore(AuthMiddleware)
   async downloadPackage(@Body() packageData, @Res() response: Response) {
     try {
       const moduleItem = await this.moduleService.findById(packageData.moduleId);
       const prefixPath = moduleItem.name.toLowerCase().replace(/\s+/g, '_');
       logger.info(prefixPath);
       return;
      const filePath = path.join(process.cwd(), 'public', 'download', 'module-package', prefixPath, packageData.fileName);
      if (!fs.existsSync(filePath)) {
        throw new Error('File not found');
      }
      response.setHeader('Content-Encoding', 'identity');
      const stat = fs.statSync(filePath);
      response.setHeader('Content-Length', stat.size);
      response.download(filePath, packageData.fileName, { headers: {'Content-Type': 'application/zip'}}, (err) => {
        if (err) {
          logger.error('Error downloading file:', err);
        } else {
          logger.info('File downloaded successfully');
        }
      });
    } catch (error) {
      logger.info(JSON.stringify(213));
    }
  }
  
  @Get('/composer/package/get')
  async getPackage(@QueryParam('file') fileName: string, @Res() response: Response) {
    try {
      const filePath = `${process.cwd()}/public/download/module-package/${fileName}`;
      if (!fs.existsSync(filePath)) {
        response.status(404).send({ message: 'File not found' });
        return;
      }
      response.download(filePath);
    } catch (error) {
      logger.info(JSON.stringify(error));
      response.status(500).send({ message: 'Error downloading file' });
    }
  }
}
