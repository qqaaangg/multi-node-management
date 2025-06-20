import { api } from '@/service/HelperService';
export const LogService = {
  async getData(category) {
    try {
      const response = await api.get(`logs/${category}`, {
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

  async getRdsm2Log() {
    return Promise.resolve(this.getData(1));
  },

  async getShopifyLog() {
    return Promise.resolve(this.getData(2));
  },

  async getDemom2Log() {
    return Promise.resolve(this.getData(4));
  },

  async getComposerLog() {
    return Promise.resolve(this.getData(7));
  }
}
