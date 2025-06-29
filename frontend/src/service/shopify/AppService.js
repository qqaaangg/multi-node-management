import { api } from '@/service/HelperService';
export const AppModelService = {
  async getData() {
    try {
      const response = await api.get(`shopify-app/`, {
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

  async getListApp() {
    const data = Promise.resolve(this.getData());
    return data;
  }
}

export const DevsiteModelService = {
  async getData() {
    try {
      const response = await api.get(`shopify-app/devsites`, {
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

  async getListDevsite() {
    const data = await this.getData();
    // status = deleted at last
    return [...data.filter(item => item.status !== 2), ...data.filter(item => item.status === 2)];
  },

  async getListActiveDevsite() {
    try {
      const response = await api.get(`shopify-app/devsites`, {
        headers: {
          accept: 'application/json'
        },
        params: {
          active: 1
        }
      });
      return response.data.data.map(item => {
        const [appSource] = item.appName.split(' - ');
        return {
          id: item.id,
          name: item.shopifyAppName,
          appSource
        };
      });
    } catch (error) {
      console.error('Error fetching data:', error.response.data);
      return [];
    }
  }
}