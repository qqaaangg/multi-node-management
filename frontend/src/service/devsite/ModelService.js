import axios from 'axios';
import BACKEND_URL from '@/config/index.js'
export const Rdsm2ModelService = {
    async getData() {
      try {
        const response = await axios.get(`${BACKEND_URL}devsite/rdsm2`, {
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
        return data.filter(item => (item.active === 1));
    },

    async getListDevsites() {
      const data = await this.getData();
      return [...data.filter(item => item.active === 1), ...data.filter(item => item.active !== 1)];
    }
  }
