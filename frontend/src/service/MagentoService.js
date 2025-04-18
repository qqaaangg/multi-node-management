import axios from 'axios';
import BACKEND_URL from '@/config/index.js'
export const VersionService = {
  async getData() {
    try {
      const response = await axios.get(`${BACKEND_URL}magento/versions`, {
        headers: {
          accept: 'application/json'
        }
      });
      return response.data.data;
    } catch (error) {
      console.error('Error fetching data:', error);
      return [];
    }
  },

  async getVersions() {
    const data = await this.getData();
    return data.map(item => ({
      name: item.versionName, 
      code: item.fileName
    }));
  }
}

export const ModuleService = {
  async getData() {
      try {
          const response = axios.get(`${BACKEND_URL}magento/modules`, {
              headers: {
                  accept: 'application/json'
              }
          });
          return response;
      } catch (error) {
          console.error('Error fetching data:', error);
          return [];
      }
  },

  async getModules() {
      const data = await this.getData();
      return data.data.data.map(item => ({
        code: item.moduleId,
        name: item.name
        // code: item.name.replace(' ', '_').toLowerCase()
      }));
    }
}
