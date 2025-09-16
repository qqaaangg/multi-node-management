import axios from 'axios';
import { HYVA_GITLAB_TOKEN, X_GITLAB_TOKEN } from '@config';
import { Container } from 'typedi';
import { ModuleService } from '@services/magento.service';
import { logger } from '@utils/logger';

export const installModulesCommand = async (modules: Array<any>, customConfig: string = '', customRepo: string = '') => {
  const moduleService = Container.get(ModuleService);
  try {
    let composerConfigCmd = customConfig;
    let composerRequireCmd = `composer require `;
    let additionConfig = ``;

    for (const module of modules) {
      const moduleModel = await moduleService.findById(module.code);
      if (!moduleModel) continue;
      let composerName = moduleModel.composerName;
      const customRepo = moduleModel.customRepo;
      if (!composerName && customRepo) {
        composerName = customRepo;
        additionConfig += moduleModel.additionConfig;
      }
      if (composerName.includes('hyva-themes/')) {
        const moduleInfo = await getHyvaGitlabModuleInfo(moduleModel.repoName, 'http_url_to_repo');
        if (!moduleInfo) continue;
        composerConfigCmd += `composer config repositories.${composerName} git ${moduleInfo.data.http_url_to_repo} && `;
      }

      if (module.branch) {
        composerRequireCmd += `${composerName}:dev-${module.branch} `;
      } else if (module.tag) {
        composerRequireCmd += `${composerName}:${module.tag} `;
      } else {
        composerRequireCmd += `${composerName} `;
      }
    }
    const baseCommand = `${composerConfigCmd} COMPOSER_MEMORY_LIMIT=-1 ${composerRequireCmd} ${customRepo} --ignore-platform-reqs`;
    return additionConfig ? `${baseCommand} && ${additionConfig}` : baseCommand;
  } catch (error) {
    logger.error(JSON.stringify(error));
    return '';
  }
}

export const getListComposerName = async (modules: Array<any>) => {
  const moduleService = Container.get(ModuleService);
  try {
    let listComposerName = ``;
    for (const module of modules) {
      const moduleModel = await moduleService.findById(module.code);
      if (moduleModel.composerName) {
        listComposerName += `${moduleModel.composerName},`;
      }
    }
    return listComposerName;
  } catch (error) {
    logger.error(JSON.stringify(error));
    return '';
  }
}

const getGitlabModuleInfo = async (packageName: string, info: string, apiUrl: string, token: string) => {
  try {
    const headers = {
      'PRIVATE-TOKEN': token
    };
    const { data: projectId } = await axios.get(
      `${apiUrl}/projects?search=${packageName}&sort=asc&order_by=name`,
      { headers }
    );

    return {
      data: {
        [info]: projectId[0][info]
      },
      message: 'Successfully'
    };
  } catch (error) {
    logger.error('Error in getGitlabModuleInfo:', error);
    // throw error;
    return {};
  }
}

export const getHyvaGitlabModuleInfo = async (packageName: string, info: string) => {
  return await getGitlabModuleInfo(
    packageName,
    info,
    'https://gitlab.hyva.io/api/v4',
    HYVA_GITLAB_TOKEN
  );
}

export const getXGitlabModuleInfo = async (packageName: string, info: string) => {
  return await getGitlabModuleInfo(
    packageName,
    info,
    'https://x-gitlab.bsscommerce.com/api/v4',
    X_GITLAB_TOKEN
  );
}

export const getGitlabBranches = async (packageName: string, apiUrl: string, token: string) => {
  try {
    const headers = {
      'PRIVATE-TOKEN': token
    };

    const { data: projects } = await axios.get(
      `${apiUrl}/projects?search=${packageName}&sort=asc&order_by=name`,
      { headers }
    );

    if (!projects || !projects[0]) {
      return [];
    }

    const projectId = projects[0].id;

    const branchesResponse = await axios.get(
      `${apiUrl}/projects/${projectId}/repository/branches?per_page=10`,
      { headers }
    );

    return branchesResponse.data.map((branch: any) => branch.name);

  } catch (error) {
    logger.error('Error in getGitlabBranches:', error);
    return [];
  }
}

export const getGitlabTags = async (packageName: string, apiUrl: string, token: string) => {
  try {
    const headers = {
      'PRIVATE-TOKEN': token
    };

    const { data: projects } = await axios.get(
      `${apiUrl}/projects?search=${packageName}&sort=asc&order_by=name`,
      { headers }
    );

    if (!projects || !projects[0]) {
      return [];
    }

    const projectId = projects[0].id;

    const tagsResponse = await axios.get(
      `${apiUrl}/projects/${projectId}/repository/tags?per_page=10`,
      { headers }
    );

    return tagsResponse.data.map((tag: any) => tag.name);

  } catch (error) {
    logger.error('Error in getGitlabTags:', error);
    return [];
  }
}

export const getHyvaGitlabBranches = async (packageName: string) => {
  return await getGitlabBranches(
    packageName,
    'https://gitlab.hyva.io/api/v4',
    HYVA_GITLAB_TOKEN
  );
}

export const getHyvaGitlabTags = async (packageName: string) => {
  return await getGitlabTags(
    packageName,
    'https://gitlab.hyva.io/api/v4',
    HYVA_GITLAB_TOKEN
  );
}

export const getXGitlabBranches = async (packageName: string) => {
  return await getGitlabBranches(
    packageName,
    'https://x-gitlab.bsscommerce.com/api/v4',
    X_GITLAB_TOKEN
  );
}

export const getXGitlabTags = async (packageName: string) => {
  return await getGitlabTags(
    packageName,
    'https://x-gitlab.bsscommerce.com/api/v4',
    X_GITLAB_TOKEN
  );
}