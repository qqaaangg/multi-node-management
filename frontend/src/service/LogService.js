import axios from 'axios';
export const LogService = {
  async getData(category) {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}logs/${category}`, {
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

  async getDemom2Log() {
    return Promise.resolve(this.getData(4));
  }
}
