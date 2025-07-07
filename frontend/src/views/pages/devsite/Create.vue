<template>
    <div class="card flex justify-center">
        <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
        <ProgressSpinner v-show="isLoading" class="overlay" />
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <div class="flex flex-col gap-2">
                <Message :severity="storageSeverity()" size="small" :life="3000" closable>{{ storageMessage }}</Message>
                <hr>
                <label for="devsite">Devsite</label>
                <div class="flex items-center gap-4">
                    <Select name="devsite" :options="devsites" :disabled="!updateForm" optionLabel="subdomain"
                        placeholder="Select devsite by subdomain" v-model="formData.devsite" fluid />
                    <Checkbox v-model="updateForm" @change="doUpdate()" name="update" size="large" binary />
                    <label for="update">Update</label>
                </div>
                <label for="subdomain" v-if="!updateForm">Subdomain</label>
                <InputText name="subdomain" type="text" v-if="!updateForm" v-model="formData.subdomain" />
                <label for="magento" v-if="!updateForm">Magento Version</label>
                <Select name="magento" :options="magentoVersions" optionLabel="name"
                    placeholder="Select magento version" fluid v-model="formData.magento" v-if="!updateForm" />
                <Fieldset legend="Modules">
                    <AutoComplete v-model="selectedModule" optionLabel="name" :suggestions="filteredModules"
                        :invalid="updateValid" @item-select="addModule" @complete="searchModule" dropdown size="medium"
                        fluid />
                    <DataTable :value="selectedModules" showGridlines>
                        <Column field="name" header="Name" style="width: 50%"></Column>
                        <Column field="branch" header="Branch" style="width: 25%">
                            <template #body="{ data }">
                                <InputText v-model="data.branch" autofocus fluid />
                            </template>
                        </Column>
                        <Column field="tag" header="Tag" style="width: 20%">
                            <template #body="{ data }">
                                <InputText v-model="data.tag" autofocus fluid />
                            </template>
                        </Column>
                        <Column header="Action" style="width: 5%">
                            <template #body="{ data }">
                                <Button icon="pi pi-trash" class="p-button-danger" @click="removeModule(data)" />
                            </template>
                        </Column>
                    </DataTable>
                </Fieldset>
                <label for="theme">Theme</label>
                <Select name="theme" :options="themes" :invalid="updateValid" v-model="formData.theme"
                    optionLabel="name" placeholder="Select theme version" fluid />
                <Fieldset legend="Customize Hyva" v-if="formData.theme.code == 'hyva'">
                    <div class="flex flex-col gap-2">
                        <label for="hyvaversion">Hyva Default Theme Version</label>
                        <InputText name="hyvaversion" type="text" v-model="formData.hyvaVersion"
                            placeholder="Example: 1.3.9" />
                        <label for="hyvacheckout">Hyva Checkout Version</label>
                        <InputText name="hyvacheckout" type="text" v-model="formData.hyvaCheckoutVersion"
                            placeholder="Example: 1.1.17" />
                    </div>
                </Fieldset>
                <label for="nginx" v-if="!updateForm">Nginx</label>
                <Textarea name="nginx" v-model="formData.nginxConfig" rows="3" cols="30" v-if="!updateForm" />
                <br>
                <hr>
                <ResultLog :param="resultBlock" />
            </div>
        </div>
    </div>
    <div class="flex flex-row justify-center items-center gap-3">
        <Button v-if="updateForm" severity="info" label="Update" class="w-full sm:w-1/6" @click="updateDevsite()" />
        <Button v-if="!updateForm" severity="primary" label="Submit" class="w-full
            sm:w-1/6" @click="createDevsite()" />
        <Button v-if="!updateForm" severity="info" label="Setup Environment" class="w-full sm:w-1/6"
            @click="createAccess($event)" />
        <ConfirmDialog>
            <template #container="{ message, acceptCallback, rejectCallback }">
                <div class="flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded">
                    <div class="rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24 -mt-20">
                        <i class="pi pi-info !text-4xl"></i>
                    </div>
                    <span class="font-bold text-2xl block mb-2 mt-6">{{ message.header }}</span>
                    <p class="mb-0">{{ message.message }}</p>
                    <div class="flex items-center gap-2 mt-6">
                        <Button label="Confirm" @click="acceptCallback" class="w-32"></Button>
                        <Button label="Cancel" outlined @click="rejectCallback" class="w-32"></Button>
                    </div>
                </div>
            </template>
        </ConfirmDialog>
    </div>
</template>

<script setup>
import ResultLog from "@/components/magento/ResultLog.vue";
import { VersionService, ModuleService } from "@/service/MagentoService";
import { Rdsm2ModelService } from "@/service/devsite/ModelService";
import { onMounted, ref, reactive } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from "primevue/useconfirm";
import { api } from '@/service/HelperService';

const magentoVersions = ref([]);
const toast = useToast();

const modules = ref();
const devsites = ref([]);
const isLoading = ref(false);
const confirm = useConfirm();
const themes = ref([
    { name: 'Luma', code: 'luma' },
    { name: 'Hyva', code: 'hyva' }
]);

const selectedModule = ref();
const selectedModules = ref([]);
const filteredModules = ref();

const formData = reactive({
    devsite: devsites[0],
    subdomain: '',
    magento: {},
    theme: {
        name: 'Luma',
        code: 'luma'
    },
    hyvaVersion: '',
    hyvaCheckoutVersion: '',
    modules: selectedModules.value,
    nginxConfig: ''
});

onMounted(() => {
    Rdsm2ModelService.getActiveList().then((data) => (devsites.value = data));

    ModuleService.getModules().then((data) => (modules.value = data));
    VersionService.getDevVersions().then((data) => {
        formData.magento = data[0];
        magentoVersions.value = data;
    });
});

const searchModule = (event) => {
    setTimeout(() => {
        if (!event.query.trim().length) {
            filteredModules.value = [...modules.value];
        } else {
            filteredModules.value = modules.value.filter((module) => {
                return module.name.toLowerCase().includes(event.query.toLowerCase());
            });
        }
    }, 250);
}

const addModule = (event) => {
    if (!selectedModules.value.find(m => m.name === event.value.name)) {
        const defaultBranch = event.value.name.startsWith('Hyva') ? 'main' : 'master';
        event.value.branch = defaultBranch;
        selectedModules.value.push({ ...event.value });
    }
    selectedModule.value = null;
};

const removeModule = (module) => {
    selectedModules.value = selectedModules.value.filter(m => m.name !== module.name);
};

const updateForm = ref(false);
const updateValid = ref(false);

const doUpdate = () => {
    updateForm.value = updateForm.value ? true : false;
}

const resultBlock = ref({
    "visible": false,
    "success": "",
    "link": "",
    "link_log": "",
    "message": ""
});

const SEARCH_MODULE = 1500;
const CONFIG_SETUP = 4000;

const rdsm2Host = import.meta.env.VITE_DEV_RDSM2_HOST;

const validateForm = async () => {
    const errors = [];

    if (!updateForm.value) {
        if (!formData.subdomain) {
            errors.push('Subdomain is required');
        } else if (!/^[a-zA-Z0-9-]+$/.test(formData.subdomain)) {
            errors.push('Subdomain can only contain letters, numbers and -');
        }
    } else {
        if (selectedModules.value.length < 1 && formData.theme.code == 'luma') {
            errors.push('Please select devsite to update, modules/theme for update.');
            updateValid.value = true;
            setInterval(() => {
                updateValid.value = false;
            }, 3000);
        }
    }

    if (errors.length > 0) {
        errors.forEach(error => {
            toast.add({
                severity: 'error',
                summary: 'Error',
                group: 'br',
                detail: error,
                life: 5000
            });
        });
        return false;
    }

    return true;
}

const createDevsite = async () => {
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    const estimate = SEARCH_MODULE * selectedModules.value.length + CONFIG_SETUP;
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, estimate);
    try {
        const subdomain = formData.subdomain.toLowerCase().replaceAll(' ', '-');
        const username = subdomain.replaceAll('-', '_');

        const response = await api.post(`devsite/rdsm2`, {
            subdomain: subdomain,
            username: username,
            magentoVersion: formData.magento.code,
            theme: formData.theme.code,
            hyvaVersion: formData.hyvaVersion,
            hyvaCheckoutVersion: formData.hyvaCheckoutVersion,
            modules: selectedModules.value,
            nginxConfig: formData.nginxConfig
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `https://${subdomain}.rdsm2.bsscommerce.com/admin`,
            "link_log": response.data.data.link_log,
            "message": "Devsite created successfully",
            "access": "admin/admin123"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Devsite created successfully`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        resultBlock.value = {
            "visible": true,
            "success": false,
            "link": `error`,
            "message": error.response.data.message
        }

        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed to create devsite`,
            life: 5000
        });
    }
}

const createAccess = async (event) => {
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    confirm.require({
        target: event.currentTarget,
        header: 'Notification',
        icon: 'pi pi-exclamation-circle',
        message: `Create environment to clone devsite. Are you sure?`,
        accept: () => {
            actionCreateAccess();
        },
        reject: () => {
        }
    });
}


const actionCreateAccess = async () => {
    const estimate = SEARCH_MODULE * selectedModules.value.length + CONFIG_SETUP;
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, estimate);
    try {
        const subdomain = formData.subdomain.toLowerCase();
        const username = subdomain.replaceAll('-', '_');
        const response = await api.post(`devsite/rdsm2/access`, {
            subdomain: subdomain,
            username: username,
            magentoVersion: formData.magento.code,
            nginxConfig: formData.nginxConfig
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `https://${subdomain}.rdsm2.bsscommerce.com/admin`,
            "link_log": response.data.data.link_log,
            "message": "Access created successfully",
            "access": "Not set yet"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Access created successfully`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        resultBlock.value = {
            "visible": true,
            "success": false,
            "link": `error`,
            "message": error.response.data.message
        }

        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed to create access`,
            life: 5000
        });
    }
}

const updateDevsite = async () => {
    const validate = await validateForm();
    if (!validate) {
        return;
    }

    const estimate = SEARCH_MODULE * selectedModules.value.length + CONFIG_SETUP;
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, estimate);
    try {
        const subdomain = formData.devsite.subdomain;
        const username = subdomain.replaceAll('-', '_');

        const response = await api.put(`devsite/rdsm2/update`, {
            subdomain: subdomain,
            username: username,
            theme: formData.theme.code,
            hyvaVersion: formData.hyvaVersion,
            hyvaCheckoutVersion: formData.hyvaCheckoutVersion,
            modules: selectedModules.value
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `https://${subdomain}.rdsm2.bsscommerce.com/admin`,
            "link_log": response.data.data.link_log,
            "message": "Devsite updated successfully",
            "access": "admin/admin123"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Devsite updated successfully`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        resultBlock.value = {
            "visible": true,
            "success": false,
            "link": `error`,
            "message": error.response.data.message
        }

        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed to update devsite`,
            life: 5000
        });
    }
}
const storage = ref(5);
const storageMessage = ref('Storage check ok');
const availableStorage = async () => {
    await fetch(`${rdsm2Host}:8001/storage-check`, {
        timeout: 2000,
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        }
    }).then((response) => {
        if (response.ok) {
            return response.json();
        }
    }).then(data => {
        storage.value = parseInt(data) || 10;
    }).catch((err) => {
        console.log(err);
    });
}
const storageSeverity = () => {
    availableStorage();
    if (storage.value >= 2) {
        storageMessage.value = "Storage check ok."
        return 'success';
    } else {
        storageMessage.value = "Out of storage."
        return 'warn';
    }
}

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
</style>
