<script setup>
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';
import { useToast } from 'primevue/usetoast';
import { api } from '@/service/HelperService';

const router = useRouter()
const toast = useToast();
const handleLogout = async () => {
    try {
        toast.add({ severity: 'success', summary: 'Success', detail: `Log out successfully`, life: 3000 });
        document.cookie = 'userId=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        document.cookie = 'fullName=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        document.cookie = 'Authorization=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        await api.post(`logout`, {
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });

        await new Promise(resolve => setTimeout(resolve, 1000));
        router.push('/auth/login');
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: `Log out failed, try again later`, life: 3000 });
    }
}

onMounted(() => {
    handleLogout()
})
</script>
<template>
    <Toast />
</template>