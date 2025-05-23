<template>
    <div class="card flex justify-center">
        <ConfirmDialog></ConfirmDialog>
        <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
        <ProgressSpinner v-show="isLoading" class="overlay"/>
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <div class="flex flex-col gap-2">
                <label for="demo">Demosite</label>
                <div class="flex items-center gap-4">
                    <Select 
                        name="demo"
                        :options="demos"
                        :disabled="!updateForm"
                        optionLabel="name"
                        v-model="formData.demo"
                        fluid
                        filter
                    />
                    <Checkbox
                        v-model="updateForm"
                        @change="doUpdate()" 
                        name="update"
                        size="large"
                        binary
                    />
                    <label for="update">Update</label>
                </div>
                <Message v-if="updateForm && formData.demo" severity="secondary">
                    <Button
                        as="a"
                        icon="pi pi-external-link"
                        variant="link"
                        :label="formData.demo.domain"
                        :href="formData.demo.domain"
                        target="_blank"
                        rel="noopener"
                    />
                </Message>

                <label for="subdomain" v-if="!updateForm">Subdomain</label>
                <InputText name="subdomain" type="text" v-if="!updateForm" v-model="formData.subdomain"/>

                <label for="magento" v-if="!updateForm">Magento Version</label>
                <Select
                    name="magento"
                    :options="magentoVersions"
                    optionLabel="name"
                    placeholder="Select magento version"
                    fluid 
                    v-model="formData.magento"
                    v-if="!updateForm"/>
                <Fieldset legend="Modules">
                    <AutoComplete
                        v-model="selectedModule"
                        optionLabel="name"
                        :suggestions="filteredModules"
                        @item-select="addModule"
                        @complete="searchModule"
                        dropdown
                        size="medium"
                        fluid
                    />
                    <DataTable :value="selectedModules" showGridlines>
                        <Column field="name" header="Name" style="width: 50%"></Column>
                        <Column field="branch" header="Branch" style="width: 25%">
                            <template #body="{ data }">
                                <InputText v-model="data.branch" autofocus fluid/>
                            </template>
                        </Column>
                        <Column field="tag" header="Tag" style="width: 20%">
                            <template #body="{ data }">
                                <InputText v-model="data.tag" autofocus fluid/>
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
                <Select
                    name="theme"
                    :options="themes"
                    v-model="formData.theme"
                    optionLabel="name"
                    placeholder="Select theme version"
                    fluid />
                <Fieldset legend="Customize Hyva" v-if="formData.theme.code == 'hyva'">
                    <div class="flex flex-col gap-2">
                        <label for="hyvaversion">Hyva Default Theme Version</label>
                        <InputText
                            name="hyvaversion"
                            type="text"
                            v-model="formData.hyvaVersion"
                            placeholder="Example: 1.3.9"/>
                        <label for="hyvacheckout">Hyva Checkout Version</label>
                        <InputText
                            name="hyvacheckout"
                            type="text"
                            v-model="formData.hyvaCheckoutVersion"
                            placeholder="Example: 1.1.17"/>
                    </div>
                </Fieldset>
                <br>
                <hr>
                <ResultLog :param="resultBlock" />
            </div>
        </div>
    </div>
    <div class="flex flex-row justify-center items-center gap-3">
        <Button
            v-if="updateForm"
            severity="info"
            label="Reset"
            class="sm:w-48"
            @click="resetDemo($event)"/>
        <Button
            v-if="updateForm"
            severity="primary"
            label="Update"
            class="sm:w-48"
            @click="updateDemo()"/>
        <Button
            v-if="updateForm"
            severity="info"
            label="Setup Backup"
            class="sm:w-48"
            @click="backupDemo($event)"/>
        <Button
            v-if="!updateForm"
            severity="primary"
            label="Create"
            class="sm:w-64"
            @click="createDemo()"/>
    </div>
</template>

<script setup>
import ResultLog from "@/components/magento/ResultLog.vue";
import { VersionService, ModuleService } from "@/service/MagentoService";
import { Demom2ModelService } from "@/service/demo/ModelService";
import { onMounted, ref, reactive } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from "primevue/useconfirm";
import { api } from '@/service/HelperService';
import { getCookie } from '@/service/HelperService';

const magentoVersions = ref([]);
const toast = useToast();
const confirm = useConfirm();
const modules = ref();
const demos = ref([]);
const isLoading = ref(false);
const themes = ref([
    { name: 'Luma', code: 'luma' },
    { name: 'Hyva', code: 'hyva' }
]);

const selectedModule = ref();
const selectedModules = ref([]);
const filteredModules = ref();

const formData = reactive({
  demo: demos[0],
  subdomain: '',
  magento: {},
  theme: {
    name: 'Luma',
    code: 'luma'
  },
  hyvaVersion: '',
  hyvaCheckoutVersion: '',
  modules: selectedModules.value
});

const userId = parseInt(getCookie('userId')) || 494;

onMounted(() => {
    Demom2ModelService.getListDemo().then((data) => (demos.value = data));
    
    ModuleService.getModules().then((data) => (modules.value = data));
    VersionService.getDemoVersions().then((data) => {
        formData.magento = data[0];
        magentoVersions.value = data;
    });
});

const searchModule = (event) => {

    if (!event.query.trim().length) {
        filteredModules.value = [...modules.value];
    } else {
        filteredModules.value = modules.value.filter((module) => {
            return module.name.toLowerCase().includes(event.query.toLowerCase());
        });
    }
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

const doUpdate = () => {
    updateForm.value = updateForm.value ? true : false;
}

const resultBlock = ref({
    "visible": false,
    "success": "",
    "link": "",
    "link_log": "",
    "message": "",
    "access": "admin/demom123@#"
});

const SEARCH_MODULE = 1500;
const CONFIG_SETUP = 4000;

const validateForm = async () => {
  const errors = [];
  
  if (!updateForm.value) {
    if (!formData.subdomain) {
      errors.push('Subdomain is required');
    } else if (!/^[a-zA-Z0-9-]+$/.test(formData.subdomain)) {
      errors.push('Subdomain can only contain letters, numbers and -');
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

const createDemo = async () => {
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    const estimate = SEARCH_MODULE*selectedModules.value.length+CONFIG_SETUP;
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, estimate);
    try {
        const subdomain = formData.subdomain.toLowerCase().replaceAll(' ','-');
        const domain = `https://${subdomain}.demom2.bsscommerce.com/`;
        const username = subdomain.replaceAll('-','_');
        const name = username.replaceAll('_',' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');        
        const response = await api.post(`demo`, {
            domain: domain,
            name: name,
            username: username,
            db: username,
            path: `/var/www/html/${subdomain}`,
            magentoVersion: formData.magento.code,
            theme: formData.theme.code,
            hyvaVersion: formData.hyvaVersion,
            hyvaCheckoutVersion: formData.hyvaCheckoutVersion,
            modules: selectedModules.value,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `https://${subdomain}.demom2.bsscommerce.com/admin`,
            "link_log": response.data.data.link_log,
            "message": "Demo created successfully",
            "access": "admin/demo123@#"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Demo created successfully`,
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
            detail: `Failed to create demo`,
            life: 5000
        });
    }
}

const updateDemo = async () => {    
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    const estimate = SEARCH_MODULE*selectedModules.value.length+CONFIG_SETUP;
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, estimate);
    try {
        const response = await api.put(`demo/update`, {
            username: formData.demo.username,
            name: formData.demo.name,
            domain: formData.demo.domain,
            theme: formData.theme.code,
            hyvaVersion: formData.hyvaVersion,
            hyvaCheckoutVersion: formData.hyvaCheckoutVersion,
            modules: selectedModules.value,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `${formData.demo.domain}/admin`,
            "link_log": response.data.data.link_log,
            "message": "Demo updated successfully",
            "access": "admin/demo123@#"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Demo updated successfully`,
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
            detail: `Failed to update demo`,
            life: 5000
        });
    }
}

const backupDemo = async () => {
    if (formData.demo === undefined) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: 'Please select demosite.',
            life: 5000
        });
        return;
    }
    confirm.require({
        message: `Are you sure you want to backup demosite ${formData.demo.name} ?`,
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        rejectProps: {
            label: 'Cancel',
            severity: 'secondary',
            outlined: true
        },
        acceptProps: {
            label: 'Proceed'
        },
        accept: () => {
            doBackup();
        }
    });
}

const resetDemo = async () => {
    if (formData.demo === undefined) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: 'Please select demosite.',
            life: 5000
        });
        return;
    }
    confirm.require({
        message: `Are you sure you want to reset demosite ${formData.demo.name} ?`,
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        rejectProps: {
            label: 'Cancel',
            severity: 'secondary',
            outlined: true
        },
        acceptProps: {
            label: 'Reset'
        },
        accept: () => {
            doReset();
        }
    });
}

const doBackup = async () => {
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, CONFIG_SETUP);
    try {
        const response = await api.put(`demo/backup`, {
            id: formData.demo.id,
            name: formData.demo.name,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `${formData.demo.domain}/admin`,
            "link_log": response.data.data.link_log,
            "message": "Demo backup successfully",
            "access": "admin/demo123@#"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Demo backup successfully`,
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
            detail: `Failed to backup demo`
        });
    }
}

const doReset = async () => {
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, CONFIG_SETUP);
    try {
        const response = await api.put(`demo/reset`, {
            id: formData.demo.id,
            name: formData.demo.name,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link": `${formData.demo.domain}/admin`,
            "link_log": response.data.data.link_log,
            "message": "Demo reset successfully",
            "access": "admin/demo123@#"
        }
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Demo reset successfully`,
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
            detail: `Failed to reset demo`
        });
    }
}

</script>
<style scoped>

.overlay {
    position:fixed !important;
    top: 0;
    left: 0;
    width: 100% !important;
    height: 100% !important;
    z-index: 100;
}

</style>