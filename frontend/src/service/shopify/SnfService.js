import { api } from '@/service/HelperService';
export const ActionService = {
    async generateListStoreIndexSize() {
        try {
            const result = await api.get(`shopify-app/snf/store-index`, {
                headers: {
                    accept: 'application/json'
                }
            });
            return result.data.data;
        } catch (error) {
            return error.message;
        }
    },
    async goLive() {
        try {
            const result = await api.put(`shopify-app/snf/go-live`, {
                headers: {
                    accept: 'application/json'
                }
            });
            return result;
        } catch (error) {
            return error.message;
        }
    }
}
