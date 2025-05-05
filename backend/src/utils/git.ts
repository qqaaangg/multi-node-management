import axios from 'axios';
import { HYVA_GITLAB_TOKEN, X_GITLAB_TOKEN } from '@config';
import { logger } from '@utils/logger';

const getGitlabModuleInfo = async (packageName: string, info: string, apiUrl: string, token: string) => {
    try {
        const headers = {
          'PRIVATE-TOKEN': token
        };
        const { data: projectId } = await axios.get(`${apiUrl}/projects?search=${packageName}&sort=asc&order_by=name`, { headers });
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
    return await getGitlabModuleInfo(packageName, info, 'https://gitlab.hyva.io/api/v4', HYVA_GITLAB_TOKEN);
}

export const getXGitlabModuleInfo = async (packageName: string, info: string) => {
    return await getGitlabModuleInfo(packageName, info, 'https://x-gitlab.bsscommerce.com/api/v4', X_GITLAB_TOKEN);
}
