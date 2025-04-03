<template>
    <div class="card">
    <Toast position="bottom-right" group="br" />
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
                    <div class="flex space-between justify-between items-center">
                        {{ data.name }}
                        <div class="flex flex-col items-start">
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Frontend" :href="'https://' + data.name + '.rdsm2.bsscommerce.com/'" target="_blank" rel="noopener" />
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Admin" :href="'https://' + data.name + '.rdsm2.bsscommerce.com/admin'" target="_blank" rel="noopener" />
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Adminer" :href="'https://' + data.name + '.rdsm2.bsscommerce.com/svc-adminer'" target="_blank" rel="noopener" />
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Log" :href="'https://example.com/files/ansible/' + data.name + '.log'" target="_blank" rel="noopener" />
                        </div>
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
            <Column header="Action" style="min-width: 16rem">
                <template #body="{ data }">
                    <ButtonGroup v-if="!progressDevsites[data.name]">
                        <ConfirmPopup group="headless">
                            <template #container="{ message, acceptCallback, rejectCallback }">
                                <div class="rounded p-4">
                                    <span>{{ message.message }}</span>
                                    <div class="flex items-center gap-2 mt-4">
                                        <Button label="Confirm" @click="acceptCallback" size="small"></Button>
                                        <Button label="Cancel" outlined @click="rejectCallback" severity="secondary" size="small" text></Button>
                                    </div>
                                </div>
                            </template>
                        </ConfirmPopup>
                        <Button v-if="!data.status.includes('ing')" 
                            label="Start" 
                            icon="pi pi-caret-right" 
                            severity="success"
                            raised
                            @click="startDevsite(data)">
                        </Button>
                        <Button v-if="!data.status.includes('ing')" 
                            label="Stop"
                            icon="pi pi-stop-circle"
                            severity="secondary"
                            raised
                            @click="stopDevsite($event, data)">
                        </Button>
                        <Button v-if="!data.status.includes('ing')"
                            label="Delete" 
                            con="pi pi-times"
                            severity="danger"
                            raised
                            @click="deleteDevsite($event, data)">
                        </Button>
                    </ButtonGroup>
                    <ProgressBar
                        style="height: 1rem"
                        :value="progress"
                        :showValue="true"
                        :mode="determinate"
                        v-if="progressDevsites[data.name]">
                    </ProgressBar>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { denvModel } from '@/service/devsite/ModelService';
import { FilterMatchMode } from '@primevue/core/api';
import { onMounted, ref } from 'vue';
import { useToast } from "primevue/usetoast";
import { useConfirm } from "primevue/useconfirm";

const toast = useToast();
const confirm = useConfirm();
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
    denvModel.getListDevsites().then((data) => {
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

const progress = ref(0);
const progressBar = ref(false);
const STOP_MAX_TIME = 10000;
const DELETE_MAX_TIME = 9000;
const START_TIMEOUT = 12000;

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
                progress.value = Math.round((elapsedTime / START_TIMEOUT) * 100);
                
                if (elapsedTime >= START_TIMEOUT) {

                    clearInterval(progressInterval);
                    resolve();
                }
            }, 500);

            fetch(`http://localhost:3000/devrds/start`, {
            // fetch(process.env.DEVRDS_BASEURL + `devrds/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({id: data.id})
            }).then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
            })
            .catch(error => {
                reject(error);
            })
            .finally(() => {
                clearInterval(progressInterval);
                resolve();
            });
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
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to start devsite ${data.name}`
        });
    }
};

const stopDevsite = (event, data) => {
    confirm.require({
        target: event.currentTarget,
        group: 'headless',
        message: `Stop devsite ${data.name} ?`,
        accept: () => {
            stop(data);
        },
        reject: () => {
            toast.add({
                severity:'info',
                summary:'Rejected',
                detail:'Decline stop.',
                life: 3000,
                group: 'br'
            });
        }
    });
}

const deleteDevsite = (event, data) => {
    confirm.require({
        target: event.currentTarget,
        group: 'headless',
        message: `Delete devsite ${data.name} ?`,
        accept: () => {
            detele(data);
        },
        reject: () => {
            toast.add({
                severity:'info',
                summary:'Rejected',
                detail:'Decline deletion.',
                life: 3000,
                group: 'br'
            });
        }
    });
}

const stopAction = async (data) => {
    if (!data?.name) {
        throw new Error('Invalid devsite data');
    }

    try {
        progressDevsites.value[data.name] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 'stopping';
        await new Promise((resolve, reject) => {
            const startTime = Date.now();

            progressInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                progress.value = Math.round((elapsedTime / START_TIMEOUT) * 100);
                
                if (elapsedTime >= START_TIMEOUT) {

                    clearInterval(progressInterval);
                    resolve();
                }
            }, 500);

            fetch(`http://localhost:3000/devrds/stop`, {
            // fetch(process.env.DEVRDS_BASEURL + `devrds/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({id: data.id})
            }).then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
            })
            .catch(error => {
                reject(error);
            })
            .finally(() => {
                clearInterval(progressInterval);
                resolve();
            });
        });

        progressDevsites.value[data.name] = false;
        progressBar.value = false;
        data.status = 'stopped';
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Devsite ${data.name} stopped successfully`,
            group: 'br'
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressDevsites.value[data.name] = false;
        progressBar.value = false;
        data.status = 'stopped';
        
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to start devsite ${data.name}`,
            group: 'br'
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
