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
                        :disabled="!updating"
                        optionLabel="name"
                        placeholder="Select devsite"
                        v-model="formData.devsite"
                        fluid
                    />
                    <Checkbox
                        v-model="updating"
                        @change="doUpdate()" 
                        name="update"
                        size="large"
                        binary
                    />
                    <label for="update">Update?</label>
                </div>
                <label for="subdomain">Subdomain</label>
                <InputText name="subdomain" type="text" :disabled="updating" v-model="formData.subdomain"/>
                <label for="magento">Magento Version</label>
                <Select name="magento" :options="magentoVersions" optionLabel="name" placeholder="Select magento version" fluid />
                <label for="module">Extension</label>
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
                    style="height: 1rem"
                    :value="progress"
                    :showValue="true"
                    :mode="determinate"
                    v-if="progressBar">
                </ProgressBar>
            </div>
        </div>
    </div>
    <div class="flex flex-row justify-center items-center gap-3">
        <Button v-if="updating" severity="info" label="Update" class="w-full sm:w-1/6" />
        <Button v-if="!updating" severity="primary" label="Submit" class="w-full sm:w-1/6" />
        <Button v-if="!updating" severity="info" label="Create Access" class="w-full sm:w-1/6" />
    </div>
</template>

<script setup>
import { useToast } from 'primevue/usetoast';
import { onMounted, ref, reactive } from 'vue';
import { VersionService, ModuleService } from "@/service/MagentoService";
import { Rdsm2ModelService } from "@/service/devsite/ModelService";


onMounted(() => {
    Rdsm2ModelService.getActiveList().then((data) => (devsites.value = data));
    VersionService.getVersions().then((data) => (magentoVersions.value = data));
    ModuleService.getModules().then((data) => (modules.value = data));
});
const magentoVersions = ref([]);

const toast = useToast();
const modules = ref();

const devsites = ref([]);

const themes = ref([
    { name: 'Luma', code: 'luma' },
    { name: 'Hyva', code: 'hyva' }
]);


const hyvaTheme = ref(false);

const formData = reactive({
  devsite: '',
  domain: '',
  magento: '',
  theme: '',
  hyvaVersion: '',
  hyvaCheckoutVersion: ''
});

const selectedModule = ref();
const selectedModules = ref([]);
const filteredModules = ref();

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

const initialValues = ref({
    username: ''
});

const updating = ref(false);

const doUpdate = () => {
    updating.value = updating.value ? true : false;
}

const tagBranchUpdate = (event) => {
    let { data, newValue, field } = event;
    if (newValue.trim().length > 0) data[field] = newValue;
    else event.preventDefault();
};


const INSTALL_MAGENTO = 105000;
const INSTALL_MODULE = 100000;
const INSTALL_THEME_HYVA = 192000;
const INSTALL_THEME_PORTO = 66000;

const progress = ref(0);
const progressBar = ref(false);
let progressInterval;
const addNewDevsite = (event) => {
    try {
        progress.value = 0;
        progressBar.value = true;
        new Promise((resolve, reject) => {
            const startTime = Date.now();

            progressInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                progress.value = Math.round((elapsedTime / START_TIMEOUT) * 100);
                
                if (elapsedTime >= START_TIMEOUT) {

                    clearInterval(progressInterval);
                    resolve();
                }
            }, 500);

            axios.post('http://localhost:3000/devrds/start', {
                id: data.id,
                domain: data.id,
                magento: data.id,
                extensions: selectedModules.value,
                theme: data.id,
                nginx: data.id
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(() => {
                
            })
            .catch(error => {
                reject(error);
            })
            .finally(() => {
                clearInterval(progressInterval);
                resolve();
            });
        });

        progressBar.value = false;
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Devsite started successfully`
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressBar.value = false;
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to start devsite`
        });
    }
}

// const createAccessDevsite = (event, data) => {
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
