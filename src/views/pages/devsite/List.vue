<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="devsites" paginator :rows="5" dataKey="id" filterDisplay="row" :loading="loadingDevsite" :showGridlines="true">
            <template #empty> No devsite available. </template>
            <template #loading> Loading... Please wait. </template>
            <Column field="date" header="Date">
                <template #body="{ data }">
                    {{ formatDate(data.created_at) }}
                </template>
                <!-- <template #filter="{ filterModel }">
                    <DatePicker v-model="filterModel.value" dateFormat="dd/mm/yy" placeholder="dd/mm/yyyy" />
                </template> -->
            </Column>
            <Column field="name" header="Info" style="min-width: 12rem">
                <template #body="{ data }">
                    <div class="mt-2 flex space-between">
                        {{ data.name }}
                        <a :href="`https://${data.name}.rdsm2.bsscommerce.com/`" target="_blank" class="mr-2">
                            <i class="pi pi-external-link"></i> Frontend
                        </a>
                        <a :href="`https://${data.name}.rdsm2.bsscommerce.com/admin`" target="_blank" class="mr-2">
                            <i class="pi pi-external-link"></i> Admin
                        </a>
                        <a :href="`https://${data.name}.rdsm2.bsscommerce.com/svc-adminer`" target="_blank" class="mr-2">
                            <i class="pi pi-external-link"></i> Adminer
                        </a>
                        <a :href="`https://example.com/files/ansible/${data.name}.log`" target="_blank">
                            <i class="pi pi-external-link"></i> Log
                        </a>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by subdomain" />
                </template>
            </Column>
            <Column header="Access" field="username">
                <template #body="{ data }">
                    <div>
                        <div class="mt-2"><strong>Username:</strong> {{ data.username }}</div>
                        <div class="mt-2"><strong>Password:</strong> {{ data.password }}</div>
                        <div class="mt-2"><strong>Command:</strong> denv shell</div>
                    </div>
                </template>
            </Column>
            <Column header="Magento Version" filterField="magento_version" :filterMenuStyle="{ width: '15rem' }">
                <template #body="{ data }">
                    {{ data.magento_version }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"/>
                </template>
            </Column>
            <Column field="created_by" header="Created By">
                <template #body="{ data }">
                    {{ data.created_by }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"/>
                </template>
            </Column>
            <Column field="status" header="Status" :showFilterMenu="false">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <Select v-model="filterModel.value" @change="filterCallback()" :options="statuses" placeholder="Select">
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column header="Action">
                <template #body="{ data }">
                    <ButtonGroup v-if="!progressDevsites[data.name]">
                        <Button v-if="!data.status.includes('ing')" 
                            label="Start" 
                            icon="pi pi-caret-right" 
                            severity="success"
                            @click="startDevsite(data)">
                        </Button>
                        <Button v-if="!data.status.includes('ing')" 
                            label="Stop"
                            icon="pi pi-stop-circle"
                            severity="secondary">
                        </Button>
                        <Button v-if="!data.status.includes('ing')"
                            label="Delete" 
                            con="pi pi-times"
                            severity="danger">
                        </Button>
                    </ButtonGroup>
                    <ProgressBar
                        style="height: 1rem"
                        :value="progress"
                        :showValue="true"
                        v-if="progressDevsites[data.name]">
                    </ProgressBar>
                </template>
            </Column>
        </DataTable>
    </div>
    <!-- <div class="progress-container" v-if="progressBar">
        <ProgressBar :value="progress" :showValue="true" />
        <span class="progress-text"></span>
    </div> -->
</template>

<script setup>
import { DevsiteDenvService } from '@/service/DevsiteDenvService';
import { FilterMatchMode } from '@primevue/core/api';
import { onMounted, ref } from 'vue';
import { useToast } from "primevue/usetoast";

const toast = useToast();
const formatDate = (value) => {
    return value.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};
const devsites = ref();
const filters = ref({
    date: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    created_by: { value: null, matchMode: FilterMatchMode.CONTAINS },
    status: { value: null, matchMode: FilterMatchMode.CONTAINS },
    magento_version: { value: null, matchMode: FilterMatchMode.CONTAINS }
});
const statuses = ref(
    [
        'active',
        'stopped',
        'creating',
        'updating',
        'starting',
        'stopping',
        'deleting'
    ]
);
const loadingDevsite = ref(true);

onMounted(() => {
    DevsiteDenvService.getListDevsites().then((data) => {
            devsites.value = getListDevsites(data);
            loadingDevsite.value = false;
        });
});
const getListDevsites = (data) => {
    return [...(data || [])].map((d) => {
        d.created_at = new Date(d.created_at);

        return d;
    });
};
const getSeverity = (status) => {
    switch (status) {
        case 'active':
            return 'success';

        case 'creating':
            return 'info';

        case 'updating':
            return 'info';
        
        case 'starting':
            return 'info';

        case 'stopping':
            return 'info';

        case 'deleting':
            return 'danger';

        case 'stopped':
            return 'secondary';
    }
}

// const startDevsite = (data) => {
//     progressDevsites.value[data.name] = true;
//     progress.value = 0;
//     progressBar.value = true;
    
//     data.status.value = "starting";

//     progressInterval = setInterval(() => {
//         progress.value += 10;
        
//         if (progress.value >= START_MAX_TIME.value) {
//             clearInterval(progressInterval);
//             progressDevsites.value[data.name] = false;
//             progressBar.value = false;
//             toast.add({
//                 severity: 'success',
//                 summary: 'Success',
//                 detail: 'Devsite ' + data.name + ' started successfully'
//             });
//         }
//     }, 1000);
// };

const progress = ref(0);
const progressBar = ref(false);
const STOP_MAX_TIME = ref(10000);
const DELETE_MAX_TIME = ref(9000);
const START_TIMEOUT = 10000;

const progressDevsites = ref({});
let progressInterval;

const startDevsite = async (data) => {
    if (!data?.name) {
        throw new Error('Invalid devsite data');
    }

    try {
        progressDevsites.value[data.name] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 'starting';
        await new Promise((resolve, reject) => {
            const startTime = Date.now();
            
            progressInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                progress.value = Math.min((elapsedTime / START_TIMEOUT) * 100, 100);
                
                if (elapsedTime >= START_TIMEOUT) {
                    clearInterval(progressInterval);
                    resolve();
                }
            }, 100);
        });

        progressDevsites.value[data.name] = false;
        progressBar.value = false;
        data.status = 'active';
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Devsite ${data.name} started successfully`
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressDevsites.value[data.name] = false;
        progressBar.value = false;
        data.status = 'stopped';
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to start devsite ${data.name}`
        });
    }
};


</script>

<style scoped>
.progress-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 300px;
    background: white;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    z-index: 1000;
}

.progress-text {
    display: block;
    margin-top: 8px;
    font-size: 14px;
    color: #666;
}
</style>
