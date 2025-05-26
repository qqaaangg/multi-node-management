<template>
    <Toast position="top-center" group="tc" />
    <div
        class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-[100vw] overflow-hidden">
        <div class="flex flex-col items-center justify-center">
            <div
                style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)">
                <div class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20" style="border-radius: 53px">
                    <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Change
                        Password</h2>
                    <Form v-slot="$form" :resolver @submit="onFormSubmit" class="grid lg:grid-cols-1 gap-4 w-full">
                        <div>
                            <FormField v-slot="$field" name="currentPassword" class="flex flex-col gap-1 mb-2">
                                <label for="currentPassword"
                                    class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">Current
                                    Password</label>
                                <Password id="currentPassword" v-model="currentPassword" placeholder="Current Password"
                                    :toggleMask="true" fluid :feedback="false" class="w-96"></Password>
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                    variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>
                            <hr class="mb-4">
                            <FormField v-slot="$field" name="newPassword" class="flex flex-col gap-1 mb-2">
                                <label for="newPassword"
                                    class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">New
                                    Password</label>
                                <Password id="newPassword" v-model="newPassword" placeholder="Password"
                                    :toggleMask="true" fluid :feedback="false" class="w-96"></Password>
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                    variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>
                            <FormField v-slot="$field" name="confirmPassword" class="flex flex-col gap-1">
                                <label for="confirmPassword"
                                    class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">Confirm
                                    Password</label>
                                <Password id="confirmPassword" v-model="confirmPassword" placeholder="Confirm Password"
                                    :toggleMask="true" fluid :feedback="false"></Password>
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                    variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>
                            <Button type="submit" class="w-full mt-4" severity="primary" label="Submit" />
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import { zodResolver } from '@primevue/forms/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'vue-router';
import { api } from '@/service/HelperService';
import Password from 'primevue/password';
import { useToast } from 'primevue';

const router = useRouter();
const toast = useToast();

const currentPassword = ref('');
const newPassword = ref('');
const confirmPassword = ref('');

const resolver = zodResolver(
    z.object({
        currentPassword: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
        newPassword: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
        confirmPassword: z.string().min(1, { message: 'Required.' })
    }).refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    })
);

const onFormSubmit = async ({ valid }) => {
    if (valid) {
        try {
            const response = await api.put(`changepassword`, {
                currentPassword: currentPassword.value,
                newPassword: newPassword.value
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            });
            document.cookie = `userId=; path=/`;
            document.cookie = `fullName=; path=/`;
            toast.add({
                severity: 'success',
                summary: 'Success',
                detail: 'Change password successfully.',
                group: 'tc',
                life: 5000
            });
            await new Promise(resolve => setTimeout(resolve, 1500));
            router.push('/auth/login');
        } catch (error) {
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: error.response.data.message,
                group: 'tc',
                life: 5000
            });
            console.log(error);
        }
    }
};
</script>

<style scoped>
.pi-eye {
    transform: scale(1.6);
    margin-right: 1rem;
}

.pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}
</style>
