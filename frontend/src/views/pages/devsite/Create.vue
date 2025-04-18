<template>
    <div class="card flex justify-center">
        <Toast />
        
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <div class="flex flex-col gap-2">
                <label for="username">Devsite</label>
                <div class="flex items-center gap-4">
                    <Select 
                        name="devsite"
                        :options="devsites"
                        :disabled="!updateForm"
                        optionLabel="name"
                        placeholder="Select devsite"
                        v-model="formData.devsite"
                        fluid
                    />
                    <Checkbox
                        v-model="updateForm"
                        @change="doUpdate()" 
                        name="update"
                        size="large"
                        binary
                    />
                    <label for="update">Update?</label>
                </div>
                <label for="subdomain" v-if="!updateForm">Subdomain</label>
                <InputText name="subdomain" type="text" v-if="!updateForm" v-model="formData.subdomain"/>
                <label for="magento">Magento Version</label>
                <Select
                    name="magento"
                    :options="magentoVersions"
                    optionLabel="name"
                    placeholder="Select magento version"
                    fluid 
                    v-model="formData.magento"/>
                    
                <div>
                </div>
                <AutoComplete
                    v-model="selectedModule"
                    optionLabel="name"
                    :suggestions="filteredModules"
                    @item-select="addModule"
                    @complete="searchModule"
                    dropdown
                    size="medium"
                    placeholder="Select Extension..."
                />
                <DataTable :value="selectedModules" showGridlines>
                    <Column field="name" header="Name" style="width: 60%"></Column>
                    <Column field="code" header="Version/Tag" style="width: 35%">
                        <template #body="{ data }">
                            <InputText v-model="data.version" autofocus fluid/>
                        </template>
                    </Column>
                    <Column header="Action" style="width: 5%">
                        <template #body="{ data }">
                            <Button icon="pi pi-trash" class="p-button-danger" @click="removeModule(data)" />
                        </template>
                    </Column>
                </DataTable>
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
                <ProgressBar
                    style="height: 2rem"
                    :value="progress"
                    :showValue="true"
                    v-if="progressBar"
                    >
                </ProgressBar>
                <ResultLog :param="resultBlock" />
            </div>
        </div>
    </div>
    <div class="flex flex-row justify-center items-center gap-3">
        <Button
            v-if="updateForm"
            severity="info"
            label="Update"
            class="w-full sm:w-1/6"
            @click="updateDevsite(formData)"/>
        <Button
            v-if="!updateForm"
            severity="primary"
            label="Submit"
            class="w-full
            sm:w-1/6"
            @click="createDevsite(formData)"/>
        <Button
            v-if="!updateForm"
            severity="info"
            label="Create Access"
            class="w-full sm:w-1/6"
            @click="createAccessDevsite(formData)"/>
    </div>
</template>

<script setup>
import BACKEND_URL from '@/config/index.js'
import ResultLog from "@/components/magento/ResultLog.vue";
import { VersionService, ModuleService } from "@/service/MagentoService";
import { Rdsm2ModelService } from "@/service/devsite/ModelService";
import { onMounted, ref, reactive } from 'vue';
import { useToast } from 'primevue/usetoast';
import axios from 'axios';

const magentoVersions = ref([]);
const toast = useToast();
const modules = ref();
const devsites = ref([]);const themes = ref([
    { name: 'Luma', code: 'luma' },
    { name: 'Hyva', code: 'hyva' }
]);


const hyvaTheme = ref(false);

const selectedModule = ref();
const selectedModules = ref([]);
const filteredModules = ref();

const formData = reactive({
  devsite: '',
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
onMounted(() => {
    Rdsm2ModelService.getActiveList().then((data) => (devsites.value = data));
    ModuleService.getModules().then((data) => (modules.value = data));
    VersionService.getVersions().then((data) => {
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
        selectedModules.value.push({ ...event.value });
    }
selectedModule.value = null;
console.log(selectedModules.value);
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
    "message": ""
});
// const resultBlock = ref({
//     "visible": true,
//     "success": true,
//     "link": "https://xteam.bsscommerce.com/files/ansible-log/m2_b2b_regitration.log",
//     "message": "jhjhjh"
// });

const INSTALL_MAGENTO = 105000;
const INSTALL_MODULE = 100000;
const INSTALL_THEME_HYVA = 192000;
const INSTALL_THEME_PORTO = 66000;

const progress = ref(0);
const progressBar = ref(false);

const createDevsite = async (data) => {
    let progressInterval;
    try {
        progress.value = 0;
        progressBar.value = 1;
        const startTime = Date.now();

        progressInterval = setInterval(() => {
            const elapsedTime = Date.now() - startTime;
            
            progress.value = Math.round((elapsedTime / INSTALL_MAGENTO) * 100);
            
            if (elapsedTime >= INSTALL_MAGENTO) {
                console.log('done');
                clearInterval(progressInterval);
                resolve();
            }
        }, 500);
        const subdomain = formData.subdomain.toLowerCase();
        await axios.post(`${BACKEND_URL}devsite/rdsm2`, {
            subdomain: subdomain,
            username: subdomain.replace('-','_'),
            magento: formData.magento.code,
            theme: formData.theme.code,
            hyvaVersion: formData.hyvaVersion,
            hyvaCheckoutVersion: formData.hyvaCheckoutVersion,
            modules: selectedModules.value,
            nginx: formData.nginx
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then(() => {
            // resultBlock.value.visible = true;
            // resultBlock.value.success = true;
            // resultBlock.value.link = `https://${subdomain}.rdsm2.com/admin`;
            // resultBlock.value.message = "Devsite created successfully";
            resultBlock.value = {
                "visible": true,
                "success": true,
                "link": `https://${subdomain}.rdsm2.com/admin`,
                "message": "Devsite created successfully"
            }
            console.log(resultBlock);
            toast.add({
                severity: 'success',
                summary: 'Success',
                detail: `Devsite created successfully`,
                group: 'br',
                life: 3000
            });
        })
        .finally(() => {
            clearInterval(progressInterval);
            progressBar.value = false;
            progress.value = 0;
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressBar.value = false;
        progress.value = 0;
        console.log(error);
        resultBlock.value.visible = true;
        resultBlock.value.success = false;
        resultBlock.value.link = "https://xteam.bsscommerce.com/files/ansible-log/m2_b2b_regitration.log";
        resultBlock.value.message = error;
        // resultBlock.value = {
        //     "visible": true,
        //     "success": false,
        //     "link": "https://xteam.bsscommerce.com/files/ansible-log/m2_b2b_regitration.log",
        //     "message": error
        // }
        console.log(resultBlock);
        
        toast.add({
            severity: 'error',
            summary: 'Error',
            group: 'br',
            detail: `Failed to created devsite`
        });
    }
}

const createAccessDevsite = (data) => {
    // confirm.require({
    //     target: event.currentTarget,
    //     group: 'headless',
    //     message: `Stop devsite ${data.name} ?`,
    //     accept: () => {
    //         stop(data);
    //     },
    //     reject: () => {
    //         toast.add({
    //             severity:'info',
    //             summary:'Rejected',
    //             detail:'Decline stop.',
    //             life: 3000,
    //             group: 'br'
    //         });
    //     }
    // });
}

// const updateDevsite = (event, data) => {
//     confirm.require({
//         target: event.currentTarget,
//         group: 'headless',
//         message: `Stop devsite ${data.name} ?`,
//         accept: () => {
//             stop(data);
//         },
//         reject: () => {
//             toast.add({
//                 severity:'info',
//                 summary:'Rejected',
//                 detail:'Decline stop.',
//                 life: 3000,
//                 group: 'br'
//             });
//         }
//     });
// }

const resolver = ({ values }) => {
    const errors = { username: [] };

    if (!values.username) {
        errors.username.push({ type: 'required', message: 'Subdomain is required.' });
    }
    
    if (values.username?.length < 3) {
        errors.username.push({ type: 'minimum', message: 'Subdomain must be at least 3 characters long.' });
    }

    return {
        errors
    };
};
</script>
