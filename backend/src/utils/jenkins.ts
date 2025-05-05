
import axios from 'axios';
import { JENKINS_AUTHENTICATION} from '@config';

export const getLatestBuildId = async (job: string) => {
  try {
    const response = await axios.get(`http://localhost:8080/job/${job}/lastBuild/api/json`, {
      headers: {
        'Content-Type': 'application/json'
      },
      auth: {
        username: 'admin', 
        password: JENKINS_AUTHENTICATION
      },
    });

    const buildId = response.data.id;
    return buildId ? parseInt(buildId) + 1 : 1;
  } catch (error) {
    throw error;
  }
}
