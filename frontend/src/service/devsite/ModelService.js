import { api } from '@/service/HelperService';
export const Rdsm2ModelService = {
    async getData() {
      try {
        const response = await api.get(`devsite/rdsm2`, {
          headers: {
            accept: 'application/json'
          }
        });
        return response.data.data;
      } catch (error) {
        console.error('Error fetching data:', error.response.data);
        return [];
      }
    },
  
    async getActiveList() {
        const data = await this.getData();
        return data.filter(item => (item.status === 1));
    },

    async getListDevsites() {
      const data = await this.getData();
      console.log(data);
      
      return [...data.filter(item => item.status === 1), ...data.filter(item => item.status !== 1)];
    }
}
