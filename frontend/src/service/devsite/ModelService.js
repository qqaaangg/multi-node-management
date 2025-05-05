import axios from 'axios';
export const Rdsm2ModelService = {
    async getData() {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}devsite/rdsm2`, {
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
      return [...data.filter(item => item.status === 1), ...data.filter(item => item.status !== 1)];
    }
    // async getListDevsites() {
    //   let data = await this.getData();
    //   data = data.sort((a, b) => b.id - a.id);
    //   return [...data.filter(item => item.status === 1), ...data.filter(item => item.status !== 1)];
    // }
}
