import axios from 'axios';
export const VersionService = {
  async getData(type) {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}magento/versions/${type}`, {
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

  async getDevVersions() {
    const data = await this.getData('dev');
    return data.map(item => ({
      name: item.versionName, 
      code: item.fileName
    }));
  },

  async getDemoVersions() {
    const data = await this.getData('demo');
    return data.map(item => ({
      name: item.versionName, 
      code: item.fileName
    }));
  }
}

export const ModuleService = {
  async getData() {
      try {
          const response = axios.get(`${import.meta.env.VITE_BACKEND_URL}magento/modules`, {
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
