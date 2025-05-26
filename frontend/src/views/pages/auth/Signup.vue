<template>
    <div
        class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-[100vw] overflow-hidden">
        <div class="flex flex-col items-center justify-center">
            <div
                style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)">
                <div class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20" style="border-radius: 53px">
                    <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Create new
                        account</h2>
                    <Form v-slot="$form" :resolver @submit="onFormSubmit" class="grid lg:grid-cols-1 gap-4 w-full">
                        <div>
                            <div class="flex gap-4">
                                <FormField v-slot="$field" name="firstName" class="flex flex-col gap-1 flex-1">
                                    <label for="firstName"
                                        class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">First
                                        Name</label>
                                    <InputText name="firstName" v-model="firstName" type="text" placeholder="First Name"
                                        class="w-full" />
                                    <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                        variant="simple">{{ $field.error?.message }}</Message>
                                </FormField>

                                <FormField v-slot="$field" name="lastName" class="flex flex-col gap-1 flex-1">
                                    <label for="lastName"
                                        class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">Last
                                        Name</label>
                                    <InputText name="lastName" v-model="lastName" type="text" placeholder="Last Name"
                                        class="w-full" />
                                    <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                        variant="simple">{{ $field.error?.message }}</Message>
                                </FormField>
                            </div>
                            <FormField v-slot="$field" name="email" class="flex flex-col gap-1">
                                <label for="email"
                                    class="block text-surface-900 dark:text-surface-0 text-base font-medium mb-2">Email</label>
                                <InputText name="email" v-model="email" type="text" placeholder="Email"
                                    class="w-full md:w-[30rem]" />
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                    variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>

                            <FormField v-slot="$field" name="password" class="flex flex-col gap-1">
                                <label for="password"
                                    class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">Password</label>
                                <Password id="password" v-model="password" placeholder="Password" :toggleMask="true"
                                    fluid :feedback="false"></Password>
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

                            <FormField v-slot="$field" name="userId" class="flex flex-col gap-1">
                                <label for="userId"
                                    class="block text-surface-900 dark:text-surface-0 font-medium text-base mb-2">User
                                    Id</label>
                                <InputText name="userId" v-model="userId" type="text" placeholder="User Id"
                                    class="w-full md:w-[30rem]" />
                                <Message v-if="$field?.invalid" severity="error" size="small" class="mb-4"
                                    variant="simple">{{ $field.error?.message }}</Message>
                            </FormField>
                            <Button type="submit" class="w-full mt-4" severity="primary" label="Sign Up" />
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
const firstName = ref('');
const lastName = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const userId = ref('');

const resolver = zodResolver(
    z.object({
        firstName: z.string().min(1, { message: 'Required.' }),
        lastName: z.string().min(1, { message: 'Required.' }),
        userId: z.string().min(1, { message: 'Required.' }).regex(/^[0-9 ]+$/, { message: 'User id can only contain numbers.' }),
        email: z.string().min(1, { message: 'Required.' }).email({ message: 'Invalid email format.' }),
        password: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
        confirmPassword: z.string().min(1, { message: 'Required.' })
    }).refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    })
);

const onFormSubmit = async ({ valid }) => {
    if (valid) {
        try {
            await api.post(`signup`, {
                email: email.value,
                password: password.value,
                fullName: `${firstName.value.trim()} ${lastName.value.trim()}`,
                id: parseInt(userId.value)
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            });
            document.cookie = `userId=; path=/`;
            document.cookie = `fullName=; path=/`;

            router.push('/auth/login');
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
