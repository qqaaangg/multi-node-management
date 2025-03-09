<script setup>
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { ModuleService } from "@/service/ModuleService";
import { DevsiteDenvService } from "@/service/DevsiteDenvService";

const toast = useToast();

onMounted(() => {
    ModuleService.getModules().then((data) => (modules.value = data));
    DevsiteDenvService.getActiveList().then((data) => (devsites.value = data));
});

const devsites = ref([]);

const magentos = ref([
    { name: 'Magento 2.4.7-p1 Community Edition', code: 'community-2.4.7-p1_sample_data.zip' },
    { name: 'Magento 2.4.6-p1 Community Edition', code: 'community-2.4.6-p1_sample_data.zip' },
    { name: 'Magento 2.4.5-p3 Community Edition', code: 'community-2.4.5-p3_sample_data.zip' },
]);

const themes = ref([
    { name: 'Luma', code: 'luma' },
    { name: 'Hyva', code: 'hyva' }
]);

const modules = ref();

const selectedModule = ref();
const selectedModules = ref([]);
const filteredModules = ref();

const searchModule = (event) => {
    setTimeout(() => {
        if (!event.query.trim().length) {
            filteredModules.value = [...modules.value];
        } else {
            filteredModules.value = modules.value.filter((module) => {
                return module.name.toLowerCase().startsWith(event.query.toLowerCase());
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

const doUpdate = ()=>{
  updating.value = updating.value ? true : false;
}

const tagBranchUpdate = (event) => {
    let { data, newValue, field } = event;
    if (newValue.trim().length > 0) data[field] = newValue;
    else event.preventDefault();
};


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

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
}
</script>

<template>
    <div class="card flex justify-center">
        <Toast />
        <Form v-slot="$form" :initialValues :resolver @submit="onFormSubmit" class="grid lg:grid-cols-1 gap-4 w-1/2">
            <div class="flex flex-col gap-2">
                <InputText name="list-modules" class="hidden" v-model="selectedModules.value"/>
                <label for="username">Devsite</label>
                <div class="flex items-center gap-4">
                    <Select 
                        name="devsite"
                        :options="devsites"
                        :disabled="!updating"
                        optionLabel="name"
                        placeholder="Select devsite"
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
                <Message v-if="$form.devsite?.invalid" severity="error" size="small" variant="simple">{{ $form.devsite.error.message }}</Message>
                <label for="subdomain">Subdomain</label>
                <InputText name="subdomain" type="text" :disabled="updating" />
                <label for="magento">Magento Version</label>
                <Select name="magento" :options="magentos" optionLabel="name" placeholder="Select magento version" fluid />
                <Message v-if="$form.devsite?.invalid" severity="error" size="small" variant="simple">{{ $form.devsite.error.message }}</Message>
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
                <Select name="theme" :options="themes" optionLabel="name" placeholder="Select theme version" fluid />
            </div>
            <div class="flex flex-row justify-center items-center gap-3">
                <Button v-if="updating" type="submit" severity="info" label="Update" class="w-full sm:w-1/6" />
                <Button v-if="!updating" type="submit" severity="primary" label="Submit" class="w-full sm:w-1/6" />
                <Button v-if="!updating" type="submit" severity="info" label="Create Access" class="w-full sm:w-1/6" />
            </div>
            <Fieldset legend="Form States" class="h-100 overflow-auto">
                <pre class="whitespace-pre-wrap">{{ $form }}</pre>
            </Fieldset>
        </Form>
    </div>
</template>
