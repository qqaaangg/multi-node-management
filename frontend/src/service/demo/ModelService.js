import axios from 'axios';
export const Demom2ModelService = {
    async getData() {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}demo`, {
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

    async getListDemo() {
      return Promise.resolve(this.getData());
    }
}
