import axios from 'axios';
export const Rdsm2ModelService = {
    async getData() {
      try {
        const response = await axios.get('http://localhost:3000/devsite/rdsm2', {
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
  
    async getActiveList() {
        const data = await this.getData();
        return data.filter(item => (item.active === 1));
    },

    async getListDevsites() {
      const data = await this.getData();
      return [...data.filter(item => item.active === 1), ...data.filter(item => item.active !== 1)];
    }
  }


// return [
//     { 
//         created_at: '2025-03-10 00:20:37',
//         name: 'bsupport-7730',
//         magento_version: 'community-2.4.6-p1',
//         created_by: 'Đinh Văn Quang',
//         username: 'bsupport_7730',
//         password: 'KR0dO4nuDkfuhwv9',
//         status: 'starting'
//     },
//     { 
//         created_at: '2025-03-05 01:20:37',
//         name: 'bsupport-7731',
//         magento_version: 'community-2.4.5-p1',
//         created_by: 'Đinh Văn Quang',
//         username: 'bsupport_7731',
//         password: 'KR0dO4nuDkfuhwv9',
//         status: 'active'
//     },
//     { 
//         created_at: '2025-02-14 02:20:37',
//         name: 'bsupport-7732',
//         magento_version: 'community-2.4.4-p1',
//         created_by: 'Đinh Văn Quang',
//         username: 'bsupport_7732',
//         password: 'KR0dO4nuDkfuhwv9',
//         status: 'stopped'
//     },
//     { 
//         created_at: '2025-02-13 03:20:37',
//         name: 'bsupport-7733',
//         magento_version: 'community-2.4.3-p1',
//         created_by: 'Đinh Văn Quang',
//         username: 'bsupport_7733',
//         password: 'KR0dO4nuDkfuhwv9',
//         status: 'stopped'
//     },
//     { 
//         created_at: '2025-02-19 04:20:37',
//         name: 'bsupport-7734',
//         magento_version: 'community-2.4.7-p1',
//         created_by: 'Đinh Văn Quang',
//         username: 'bsupport_7734',
//         password: 'KR0dO4nuDkfuhwv9',
//         status: 'active'
//     },
//     { 
//         created_at: '2025-02-12 05:20:37',
//         name: 'bsupport-7735',
//         magento_version: 'community-2.4.6-p1',
//         created_by: 'Đinh Văn Quang',
//         username: 'bsupport_7735',
//         password: 'KR0dO4nuDkfuhwv9',
//         status: 'active'
//     },
// ];