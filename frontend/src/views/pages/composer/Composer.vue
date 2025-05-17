<template>
    <div class="card flex justify-center">
        <Loading :isLoading="isLoading"></Loading>
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <div class="flex flex-col gap-2">
                <label for="module">Module:</label>
                <AutoComplete
                    name="module"
                    v-model="module"
                    optionLabel="name"
                    :suggestions="filteredModules"
                    @complete="searchModule"
                    placeholder="Select Module"
                    dropdown
                    size="medium"
                    fluid
                />
                <hr class="border-t border-gray-300">   
                <br class="my-4">
                
                <div class="flex flex-row justify-center items-center gap-3">
                    <Button
                        severity="primary"
                        label="Build"
                        class="sm:w-64"
                        @click="buildComposer()"/>
                </div>
                <div class="card" v-if="result">
                    <Message v-if="!error" severity="secondary" size="small">
                        <Button
                            as="a"
                            icon="pi pi-external-link"
                            variant="link"
                            :href="jenkinLink.linkLog"
                            label="Link Log"
                            target="_blank"
                            rel="noopener"
                        />
                    </Message>
                    <Message v-if="error" severity="info" size="large">Error: {{ error }}</Message>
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
const module = ref();
const isLoading = ref(false);
const filteredModules = ref();
const result = ref(false);
const error = ref(null);
const jenkinLink = ref(null);

const userId = parseInt(getCookie('userId')) || 494; //quangdv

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

const BUILD_COMPOSER = 20000;

const validateForm = async () => {
  const errors = [];
  
  if (!module) {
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

const buildComposer = async () => {    
    const validate = await validateForm();
    if (!validate) {
        return;
    }
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, BUILD_COMPOSER);
    
    try {
        const response = await api.post(`composer/package`, {
            id: module.code,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        jenkinLink.value = response.data.data;
        
        result.value = true;
        console.log(jenkinLink);
        return;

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

</script>
<style scoped>

.--p-message-content-padding{
    padding: 0;
}

</style>