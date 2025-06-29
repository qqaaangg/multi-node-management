<template>
    <div class="card flex justify-center">
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <Tabs value="Create">
                <TabList class="flex justify-center">
                    <Tab value="Create">Create</Tab>
                    <Tab value="Update">Update</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="Create">
                        <div class="m-auto bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20 rounded-lg">
                            <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
                            <ProgressSpinner v-show="isLoading" class="overlay" />
                            <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Setup
                                Shopify App Devsite</h2>

                            <Form v-slot="$form" :resolver @submit="onFormSubmit"
                                class="grid lg:grid-cols-1 gap-4 w-full">
                                <div>
                                    <FormField v-slot="$field" name="subdomain" class="flex flex-col gap-1 mb-4">
                                        <InputText name="subdomain" type="text"
                                            placeholder="Subdomain (Ex: search-n-filter)" maxlength="24" />
                                        <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">
                                            {{
                                                $field.error?.message }}</Message>
                                    </FormField>
                                    <div class="flex gap-4 mb-4 ">
                                        <FormField v-slot="$field" name="app_source_id"
                                            class="flex flex-col gap-1 mb-4 flex-1">
                                            <Select name="app_source_id" :options="apps" optionLabel="name"
                                                optionValue="id" placeholder="Select app" fluid />
                                            <Message v-if="$field?.invalid" severity="error" size="small"
                                                variant="simple">{{
                                                    $field.error?.message }}</Message>
                                        </FormField>

                                        <FormField v-slot="$field" name="branch"
                                            class="flex flex-col gap-1 mb-4 flex-1">
                                            <InputText name="branch" type="text" placeholder="Branch" />
                                            <Message v-if="$field?.invalid" severity="error" size="small"
                                                variant="simple">{{
                                                    $field.error?.message }}</Message>
                                        </FormField>
                                        <FormField v-slot="$field" name="tag" class="flex flex-col gap-1 mb-4 flex-1">
                                            <InputText name="tag" type="text" placeholder="Tag" />
                                            <Message v-if="$field?.invalid" severity="error" size="small"
                                                variant="simple">{{
                                                    $field.error?.message }}</Message>
                                        </FormField>
                                    </div>
                                    <FormField v-slot="$field" name="app_name" class="flex flex-col gap-1 mb-4">
                                        <InputText name="app_name" type="text" placeholder="App Name" />
                                        <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">
                                            {{
                                                $field.error?.message }}</Message>
                                    </FormField>

                                    <FormField v-slot="$field" name="app_handle" class="flex flex-col gap-1 mb-4">
                                        <InputText name="app_handle" type="text" placeholder="App Handle" />
                                        <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">
                                            {{
                                                $field.error?.message }}</Message>
                                    </FormField>

                                    <FormField v-slot="$field" name="app_key" class="flex flex-col gap-1 mb-4">
                                        <InputText name="app_key" type="text" placeholder="App Client ID" />
                                        <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">
                                            {{
                                                $field.error?.message }}</Message>
                                    </FormField>

                                    <FormField v-slot="$field" name="app_secret" class="flex flex-col gap-1 mb-4">
                                        <Password name="app_secret" placeholder="App Client Secret" :feedback="false"
                                            variant="filled" fluid />
                                        <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">
                                            {{
                                                $field.error?.message }}</Message>
                                    </FormField>
                                    <Button type="submit" class="w-full mt-4" severity="primary" label="Submit" />
                                </div>
                            </Form>
                            <div v-if="resultBlock.visible">
                                <Fieldset legend="Result" v-if="resultBlock.success">
                                    <p class="m-0">Status: <span class="font-bold text-blue-500">processing</span></p>
                                    <span>Link log:
                                        <Button as="a" icon="pi pi-external-link" variant="link" label="Jenkins Log"
                                            :href="resultBlock.link_log" target="_blank" rel="noopener" />
                                    </span>
                                    <p>Access: devbss/bss123@#</p>
                                </Fieldset>
                                <Fieldset legend="Result" v-if="!resultBlock.success">
                                    <p class="m-0">Status: <span class="font-bold text-red-500">failed</span></p>
                                    <p class="m-0">Error:
                                    </p>
                                    <code>
                                        {{ resultBlock.message }}
                                </code>
                                </Fieldset>
                            </div>
                        </div>
                    </TabPanel>
                    <TabPanel value="Update">
                        <div class="m-auto bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20 rounded-lg">
                            <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
                            <ProgressSpinner v-show="isLoading" class="overlay" />
                            <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Update
                                Shopify App Devsite</h2>

                            <Form v-slot="$formUpdate" @submit="onFormUpdate" class="grid lg:grid-cols-1 gap-4 w-full">
                                <div>
                                    <FormField v-slot="$field" class="flex flex-col gap-1 mb-4">
                                        <Select name="devsite" :options="devsites" v-model="devsite" optionLabel="name"
                                            placeholder="Select shopify app devsite" :change="setAppSource()" value
                                            fluid />
                                    </FormField>
                                    <div class="flex gap-4 mb-4 ">
                                        <FormField v-slot="$field" class="flex flex-col gap-1 mb-4 flex-1">
                                            <InputText name="app_source" type="text" v-model="appSouceName"
                                                placeholder="App Source Name" disabled />
                                        </FormField>

                                        <FormField v-slot="$field" class="flex flex-col gap-1 mb-4 flex-1">
                                            <InputText name="branch" type="text" v-model="appBranch"
                                                placeholder="Branch" />
                                        </FormField>
                                        <FormField v-slot="$field" class="flex flex-col gap-1 mb-4 flex-1">
                                            <InputText name="tag" type="text" v-model="appTag" placeholder="Tag" />
                                        </FormField>
                                    </div>
                                    <Accordion value="0">
                                        <AccordionPanel value="1">
                                            <AccordionHeader>Advanced</AccordionHeader>
                                            <AccordionContent>
                                                <Fieldset legend="Database - Prisma">
                                                    <FormField v-slot="$field" class="flex flex-col gap-1 mb-4">
                                                        <div class="flex items-center gap-2">
                                                            <Checkbox inputId="ignore" v-model="ignoreDataLoss" binary
                                                                name="ignore_data_loss" />
                                                            <label>Ignore data loss</label>
                                                        </div>
                                                    </FormField>
                                                    <FormField v-slot="$field" name="reset_db"
                                                        class="flex flex-col gap-1 mb-4">
                                                        <div class="flex items-center gap-2">
                                                            <Checkbox inputId="reset" v-model="resetDb" name="reset_db"
                                                                binary />
                                                            <label>Force Reset Database</label>
                                                        </div>
                                                    </FormField>
                                                </Fieldset>
                                            </AccordionContent>
                                        </AccordionPanel>
                                    </Accordion>
                                    <Button type="submit" class="w-full mt-4" severity="info" label="Update" />
                                </div>
                            </Form>
                            <div v-if="resultBlock.visible">
                                <Fieldset legend="Result" v-if="resultBlock.success">
                                    <p class="m-0">Status: <span class="font-bold text-blue-500">processing</span></p>
                                    <span>Link log:
                                        <Button as="a" icon="pi pi-external-link" variant="link" label="Jenkins Log"
                                            :href="resultBlock.link_log" target="_blank" rel="noopener" />
                                    </span>
                                    <p>Access: devbss/bss123@#</p>
                                </Fieldset>
                                <Fieldset legend="Result" v-if="!resultBlock.success">
                                    <p class="m-0">Status: <span class="font-bold text-red-500">failed</span></p>
                                    <p class="m-0">Error:
                                    </p>
                                    <code>
                                        {{ resultBlock.message }}
                                </code>
                                </Fieldset>
                            </div>
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </div>
    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { zodResolver } from '@primevue/forms/resolvers/zod';
import { z } from 'zod';
import { api } from '@/service/HelperService';
import { AppModelService, DevsiteModelService } from "@/service/shopify/AppService";
import { getCookie } from '@/service/HelperService';
import { useToast } from 'primevue/usetoast';

const apps = ref([]);
const devsites = ref([]);
const userId = parseInt(getCookie('userId'));
const toast = useToast();
const isLoading = ref(false);
const CONFIG_SETUP = 4000;
const resultBlock = ref({
    "visible": false,
    "success": "",
    "link": "",
    "link_log": "",
    "message": ""
});
onMounted(() => {
    AppModelService.getListApp().then((data) => (apps.value = data));
    DevsiteModelService.getListActiveDevsite().then((data) => (devsites.value = data));
});

const devsite = ref({});
const appSouceName = ref();
const appBranch = ref();
const appTag = ref();
const ignoreDataLoss = ref(true);
const resetDb = ref(false);

const setAppSource = () => {
    appSouceName.value = devsite?.value.appSource;
}

const resolver = zodResolver(
    z.object({
        subdomain: z.string().min(1, { message: 'Required.' }).regex(/^[a-zA-Z0-9-]+$/, { message: 'Only letters, numbers and - are allowed.' }),
        app_source_id: z.number({ message: "Required" }),
        app_name: z.string().min(1, { message: 'Required.' }),
        app_handle: z.string().min(1, { message: 'Required.' }),
        app_key: z.string().min(1, { message: 'Required.' }),
        app_secret: z.string().min(1, { message: 'Required.' }),
        branch: z.string().nullable(),
        tag: z.string().nullable(),
    })
);

const onFormSubmit = async (e) => {
    if (e.valid) {
        isLoading.value = true;
        setTimeout(() => {
            isLoading.value = false;
        }, CONFIG_SETUP);
        try {
            const formData = e.values;

            await api.post(`shopify-app/devsite/create`, {
                ...formData,
                user_id: userId
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            }).then((data) => {
                resultBlock.value = {
                    "visible": true,
                    "success": true,
                    "link_log": data.data.data.link_log,
                    "message": "App created successfully.",
                    "access": "admin/admin123"
                }
            }).catch((err) => {
                console.error('Error:', err);
                resultBlock.value = {
                    "visible": true,
                    "success": false,
                    "link_log": data.data.data.link_log,
                    "message": "App created failed.",
                    "access": "admin/admin123"
                }
            });
        } catch (error) {
            toast.add({ severity: 'error', summary: 'Error', detail: 'Something went wrong, try again later.' });
        }
    }
};
const onFormUpdate = async (e) => {
    const formData = e.values;
    if (!formData.devsite) return;

    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, CONFIG_SETUP);
    try {
        const prismaOption = resetDb.value === true ? '--force-reset' : ignoreDataLoss.value === true ? '--accept-data-loss' : '';
        await api.put(`shopify-app/devsite/update`, {
            id: formData.devsite.id,
            prismaOption: prismaOption,
            branch: formData.branch,
            tag: formData.tag,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        }).then((data) => {
            resultBlock.value = {
                "visible": true,
                "success": true,
                "link_log": data.data.data.link_log,
                "message": "App created successfully.",
                "access": "admin/admin123"
            }
        }).catch((err) => {
            console.error('Error:', err);
            resultBlock.value = {
                "visible": true,
                "success": false,
                "link_log": data.data.data.link_log,
                "message": "App created failed.",
                "access": "admin/admin123"
            }
        });
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Something went wrong, try again later.' });
    }
};
</script>

<style scoped>
.overlay {
    position: fixed !important;
    top: 0;
    left: 0;
    width: 100% !important;
    height: 100% !important;
    z-index: 100;
}

.pi-eye {
    transform: scale(1.6);
    margin-right: 1rem;
}

.pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}
</style>
