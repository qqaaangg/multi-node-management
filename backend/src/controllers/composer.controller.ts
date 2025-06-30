import { Container } from 'typedi';
import { ComposerService } from '@services/composer.service';
import { ModuleService } from '@services/magento.service';
import { Controller, Get, Body, Post, UseBefore, HttpCode, Param, Res, Req } from 'routing-controllers';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { RequestWithUser } from '@interfaces/auth.interface';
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
  async buildComposer(@Req() req: RequestWithUser, @Body() composerData) {
    const result = await this.composer.build(composerData.moduleId, req.user.id);

    return { data: result, message: 'built' };
  }

  @Get('/composer/show/:id/:freeModule')
  @UseBefore(AuthMiddleware)
  async showPackage(@Param('id') moduleId: number, @Param('freeModule') freeModule: boolean) {
    const listPackage = await this.composer.showPackage(moduleId, freeModule);
    return { data: listPackage, message: 'shown' };
  }

  @Post('/composer/package')
  @UseBefore(AuthMiddleware)
  async buildPackage(@Req() req: RequestWithUser, @Body() packageData) {
    const listPackage = await this.composer.buildPackage(
      packageData.id,
      packageData.version,
      req.user.id,
      packageData.freeModule
    );

    return { data: listPackage, message: 'built' };
  }

  @Get('/composer/:moduleId/download/:fileName')
  @HttpCode(200)
  @UseBefore(AuthMiddleware)
  async downloadPackage(@Param('moduleId') moduleId: number, @Param('fileName') fileName: string, @Res() res: Response): Promise<void> {
    try {      
      const moduleItem = await this.moduleService.findById(moduleId);
      const prefixPath = moduleItem.name.toLowerCase().replace(/\s+/g, '_');
      const filePath = path.join(process.cwd(), 'private', 'download', 'module-package', prefixPath, fileName);
      if (!fs.existsSync(filePath)) {
        throw new Error('File not found');
      }
      const stats = fs.statSync(filePath);
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Length', `${stats.size}`);
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error('Download error:', err);
        } else {
          console.log(`Download of ${fileName} finished.`);
        }
      });
    } catch (error) {
      logger.error(JSON.stringify(error));
    } finally {
      // prevent error 404
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
}
