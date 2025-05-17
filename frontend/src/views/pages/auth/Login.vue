<template>
    <div class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-[100vw] overflow-hidden">
        <div class="flex flex-col items-center justify-center">
            <div style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)">
                <div class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20" style="border-radius: 53px">
                    <Form v-slot="$form" :resolver @submit="onFormSubmit" class="grid lg:grid-cols-1 gap-4 w-full">
                        <div>
                            <FormField v-slot="$field" name="email" class="flex flex-col gap-1">
                                <label for="email" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">Email</label>
                                <InputText name="email" v-model="email" type="text" placeholder="Email" class="w-full md:w-[30rem]" />
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4" variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>

                            <FormField v-slot="$field" name="password" class="flex flex-col gap-1">
                                <label for="password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">Password</label>
                                <Password id="password" v-model="password" placeholder="Password" :toggleMask="true" fluid :feedback="false"></Password>
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4" variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>
                            
                            <div class="flex items-center justify-between mt-2 mb-8 gap-8">
                                <span class="font-medium no-underline ml-2 text-right cursor-pointer text-primary">Forgot password?</span>
                            </div>
                            <Button type="submit" class="w-full" severity="primary" label="Sign In" />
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

const router = useRouter();
const email = ref('');
const password = ref('');

const resolver = zodResolver(
    z.object({
        email: z.string().min(1, {message: 'Required.' }).email({ message: 'Invalid email format.' }),
        password: z.string().min(8, { message: 'Password must be at least 8 characters.' })    })
);

const onFormSubmit = async ({ valid }) => {
  if (valid) {
    try {
        const response = await api.post(`login`, {
            email: email.value,
            password: password.value
        }, {
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });
        document.cookie = `userId=${response.data.data.id}; path=/`;
        document.cookie = `fullName=${response.data.data.fullName}; path=/`;
        
        router.push('/devsite/create');
    } catch (error) {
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
