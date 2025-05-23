<template>
    <div class="card flex justify-center">
        <Loading :isLoading="isLoading"></Loading>
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <div class="flex flex-col gap-2">
                <label for="module">Module:</label>
                <AutoComplete
                    name="module"
                    v-model="formData.module"
                    optionLabel="name"
                    :suggestions="filteredModules"
                    @complete="searchModule"
                    placeholder="Select Module"
                    dropdown
                    size="medium"
                    fluid
                />
                <label for="branch">Branch:</label>
                <InputText
                    name="branch"
                    type="text"
                    v-model="formData.branch"
                    optionLabel="branch"
                    placeholder="Fill in Branch"
                    dropdown
                    size="medium"
                    fluid
                />
                <label for="tag">Tag:</label>
                <InputText
                    name="tag"
                    type="text"
                    v-model="formData.tag"
                    optionLabel="tag"
                    placeholder="Fill in Tag"
                    dropdown
                    size="medium"
                    fluid
                />
                <div class="flex items-center gap-2">
                    <label for="freeModule">Free:</label>
                    <Checkbox
                        v-model="formData.freeModule" 
                        name="freeModule"
                        size="large"
                        binary
                    />
                </div>
                <br class="my-4">
                <hr class="border-t border-gray-300">   
                <br class="my-4">
                
                <div class="flex flex-row justify-center items-center gap-3">
                    <Button
                        severity="primary"
                        :label="formData.freeModule ? 'Build free package' : 'Build Package'"
                        class="sm:w-64"
                        @click="buildPackage()"/>
                    <Button
                        severity="secondary"
                        :label="formData.freeModule ? 'Show free package' : 'Show package'"
                        class="sm:w-64"
                        @click="showPackage()"/>
                </div>
                <div class="card" v-if="result">
                    <DataTable v-if="listPackage?.[0]?.dir?.includes('.zip')" :value="listPackage" size="small" tableStyle="min-width: 50rem">
                        <Column v-if="!formData.freeModule" field="dir" header="Link Download" style="width: 25%">
                            <template #body="{ data }">
                                <Message severity="secondary" size="small">
                                    <Button
                                        as="a"
                                        icon="pi pi-download"
                                        variant="link"
                                        :label="data.fileName"
                                        @click="downloadPackage(data)"
                                        target="_blank"
                                        rel="noopener"
                                    />
                                </Message>
                            </template>
                        </Column>
                        <Column v-if="formData.freeModule" field="dir" header="Link Download" style="width: 25%">
                            <template #body="{ data }">
                                <Message severity="secondary" size="small">
                                    <Button
                                        as="a"
                                        :label="data.fileName"
                                        :href="downloadLink + data.dir"
                                        icon="pi pi-download"
                                        variant="link"
                                        target="_blank"
                                        rel="noopener"
                                    />
                                </Message>
                            </template>
                        </Column>
                    </DataTable>
                    <Message v-if="!listPackage?.[0]?.dir?.includes('.zip')" severity="info" size="large">No package found</Message>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ModuleService } from "@/service/MagentoService";
import Loading from "@/components/page/Loading.vue";
import { onMounted, ref, reactive } from 'vue';
import { useToast } from 'primevue/usetoast';
import { api } from '@/service/HelperService';
import { getCookie } from '@/service/HelperService';

const toast = useToast();
const modules = ref();
const isLoading = ref(false);
const filteredModules = ref();
const result = ref(false);
const listPackage = ref([]);
const downloadLink = reactive(import.meta.env.VITE_BASE_URL + 'download/module-package/');

const userId = parseInt(getCookie('userId')) || 494; //quangdv
const formData = reactive({
    module: '',
    branch: '',
    tag: '',
    freeModule: 0,
    userId: userId
});

onMounted(() => {  
    ModuleService.getModules().then((data) => (modules.value = data));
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

const CONFIG_SOURCE = 13000;
const GET_SOURCE = 2000;

const validateForm = async () => {
  const errors = [];
  
  if (!formData.module) {
      errors.push('Module is required');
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

const buildPackage = async () => {    
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    const estimate = (formData.tag || formData.branch) ? 3000 : CONFIG_SOURCE;
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, estimate);
    
    try {
        const response = await api.post(`composer/package`, {
            id: formData.module.code,
            version: [formData.branch, formData.tag].filter(Boolean),
            freeModule: formData.freeModule,
            userId: formData.userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        listPackage.value = response.data.data;
        
        result.value = true;

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Packages are built successfully`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        console.log(error);
        
        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed to build package`,
            life: 5000
        });
    }
}

const showPackage = async () => {    
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, GET_SOURCE);
    try {
        const response = await api.get(`composer/show/${formData.module.code}/${formData.freeModule}`, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Successfully`,
            group: 'br',
            life: 3000
        });
        listPackage.value = response.data.data;
        result.value = true;
    } catch (error) {
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed`,
            life: 5000
        });
    }
}

const downloadPackage = async (data) => {
    try {
        await api.get(`composer/download/${parseInt(formData.module.code)}/${data.fileName}`, {}, {
            headers: {
                'Content-Type': 'application/zip'
            },
            responseType: 'blob'
        }).then((response) => {
            console.log(response);
            
            const blob = response.data;
            const href = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = href;
            link.setAttribute('download', data.fileName);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(href);
        }).catch((error) => {
            toast.add({
                severity: 'error',
                summary: 'Error',
                group: 'br', 
                detail: 'Download Package Failed.',
                life: 3000
            });
            console.log((error));
        }); 
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Successfully`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        console.log(123);
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed`,
            life: 5000
        });
    }
}

</script>
<style scoped>

.--p-message-content-padding{
    padding: 0;
}

</style>