import shell from 'shelljs';
import path from 'path';
import { Service } from 'typedi';
import { Module } from '@interfaces/magento.interface';
import { Container } from 'typedi';
import { ModuleService } from '@services/magento.service';
import { logger } from '@utils/logger';
import { getXGitlabModuleInfo, getXGitlabTags } from '@utils/git';
import { JENKINS_HOST, JENKINS_TOKEN_COMPOSER, JENKINS_AUTHENTICATION, X_GITLAB_TOKEN, LINK_LOG } from '@config';
import { getLatestBuildId } from '@utils/jenkins';
import simpleGit, { SimpleGit } from 'simple-git';
import { LogService } from '@services/log.service';
import { CreateLogDto } from '@dtos/log.dto';
import axios from 'axios'; 

@Service()
export class ComposerService {
    public moduleService = Container.get(ModuleService);
    public logService = Container.get(LogService);
    private git: SimpleGit = simpleGit();

    public async build(composerData: { moduleId: number, userId: number }): Promise<Object> {
      const findOne: Module = await this.moduleService.findById(composerData.moduleId);
      const sshUrl = await getXGitlabModuleInfo(findOne.repoName, 'ssh_url_to_repo');
      if (!sshUrl) {
        await this.addLog({
          name: findOne.name,
          action: 'composer',
          detail: "Failed: ssh_url_to_repo doensn't exist.",
          category: 7,
          userId: composerData.userId
        });
        return;
      }
      await this.jenkinBuildComposer(sshUrl.data.ssh_url_to_repo);
      const jenkinsBuildId = await getLatestBuildId('composer');
      const linkLog = `${LINK_LOG}/job/composer/${jenkinsBuildId}/pipeline-console/`;
      return {
        linkLog: linkLog
      };
    }

    private async jenkinBuildComposer(sshUrl: string): Promise<any> {
      const jenkinsUrl = `${JENKINS_HOST}/job/composer/buildWithParameters/`;
  
      try {
        const response = await axios.post(`${jenkinsUrl}`, {}, {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          auth: {
            username: 'admin', 
            password: JENKINS_AUTHENTICATION
          },
          params: {
            token: JENKINS_TOKEN_COMPOSER,
            infor: JSON.stringify({
              action: "build",
              ssh_link_to_repo: sshUrl
            })
          }
        });
        if (response.status !== 201) {
          throw new Error(`Jenkins API call failed with status ${response.status}`);
        }
  
        return;
  
      } catch (error) {
        throw new Error(`Failed to trigger Jenkins job: ${error.message}`);
      }
    }

    public async showPackage(moduleId: number, freeModule: number): Promise<Object[]> {
      try {
        const findOne: Module = await this.moduleService.findById(moduleId);
        const repoName = findOne.name.toLowerCase().replace(/\s+/g, '_');
        const rootFolder = freeModule ? path.join(
          process.cwd(),
          '..',
          'frontend',
          'public',
          'download',
          'module-package',
          repoName
        ) : path.join(
          process.cwd(),
          'private',
          'download',
          'module-package',
          repoName
        );
        const listPackage = (await shell.exec(`cd ${rootFolder} && ls -r`).stdout.trim().split('\n')).map(
          item => ({
            dir: path.join(repoName, item),
            fileName: item
          })
        );
        return listPackage;
      } catch (error) {
        logger.error(JSON.stringify(error))
        return [];
      }
    }

    public async buildPackage(moduleId: number, versions: string[], userId: number, freeModule: number): Promise< Object[]> {
      try {
        const findOne: Module = await this.moduleService.findById(moduleId);
        const gitInfo = await getXGitlabModuleInfo(findOne.repoName, 'http_url_to_repo');
        const listVersion = versions.length > 0 ? versions : await getXGitlabTags(findOne.repoName);
        const repoUrl = gitInfo.data?.http_url_to_repo.replace('https://', `https://composer:${X_GITLAB_TOKEN}@`);
        const repoName = findOne.name.toLowerCase().replace(/\s+/g, '_');
        const listPackage = freeModule ? this.buildSource(
          findOne.name.toLowerCase().replace(/\s+/g, '_'),
          repoUrl, 
          listVersion,
          path.join(process.cwd(), '..', 'frontend', 'public', 'download', 'module-package', repoName)
        ) : this.buildSource(
          findOne.name.toLowerCase().replace(/\s+/g, '_'),
          repoUrl,
          listVersion,
          path.join(process.cwd(), 'private', 'download', 'module-package', repoName)
        );
        await this.addLog({
          name: findOne.name,
          action: 'package',
          detail: JSON.stringify(listVersion),
          category: 7,
          userId: userId
        });
        return listPackage;
      } catch (error) {
        logger.error(JSON.stringify(error))
        return [];
      }
    }

    private async createFreePackage(repoName: string, repoUrl: string, versions: string[]): Promise<Object[]> {
      try {
        const packagePath = path.join(process.cwd(), '..', 'frontend', 'public', 'download', 'module-package', repoName);
        const listPackage = await this.buildSource(repoName, repoUrl, versions, packagePath);
        return listPackage;
      } catch (error) {
        logger.error('Error creating package:', error);
        throw error;
      }
    }

    private async createPackage(repoName: string, repoUrl: string, versions: string[]): Promise<Object[]> {
      try {
        const packagePath = path.join(process.cwd(), 'private', 'download', 'module-package', repoName);
        const listPackage = await this.buildSource(repoName, repoUrl, versions, packagePath);
        return listPackage;
      } catch (error) {
        logger.error('Error creating package:', error);
        throw error;
      }
    }

    private async buildSource(repoName: string, repoUrl: string, versions: string[], packagePath: string): Promise<Object[]> {
      try {
        const paths: { dir: string, fileName: string }[] = [];
        let moduleName: string = '';
        await shell.rm('-rf', packagePath);
        await shell.mkdir('-p', packagePath);
        for (const version of versions) {
          const targetPath = path.join(packagePath, version);
          await this.git.clone(repoUrl, targetPath, ['-b', version]);
          await shell.rm('-rf', path.join(targetPath, '.git'));
          if (!moduleName) {
            moduleName = await shell.exec(`cd ${targetPath} && grep -m1 'Bss_' registration.php | sed -n 's/.*\\(Bss_[A-Za-z0-9]*\\).*/\\1/p'`).stdout.trim();
          }
          
          await shell.exec(`cd ${packagePath} && mv ${version} ${moduleName} && zip -rq ${moduleName}_M2_${version}.zip ${moduleName} && rm -rf ${moduleName}`);
          paths.push({
            dir: path.join(repoName, `${moduleName}_M2_${version}.zip`),
            fileName: `${moduleName}_M2_${version}.zip`
          });
        }
        return paths;
      } catch (error) {
        logger.error('Error creating package:', error);
        throw error;
      }
    }

    private async addLog(logData: CreateLogDto) {
      await this.logService.createLog(logData);
    }
}
