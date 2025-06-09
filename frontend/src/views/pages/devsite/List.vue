<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="devsites" paginator :rows="10" dataKey="id" filterDisplay="row"
            :loading="loadingDevsite" :showGridlines="true">
            <template #empty> No devsite available. </template>
            <template #loading> Loading... Please wait. </template>
            <template #header>
                <div class="flex justify-end">
                    <span>
                        <Tag value="active" severity="1" />: {{ devsites?.filter(site => site.status === 1).length || 0 }} / {{ devsites?.length || 0 }}
                    </span>
                </div>
            </template>
            <Column field="date" header="Date" style="min-width: 8rem">
                <template #body="{ data }">
                    <!-- {{ (data.createdAt) }} -->
                    {{ formatDate(data.createdAt) }}
                </template>
                <!-- <template #filter="{ filterModel }">
                    <DatePicker v-model="filterModel.value" dateFormat="dd/mm/yy" placeholder="dd/mm/yyyy" />
                </template> -->
            </Column>
            <Column field="subdomain" header="Info" style="min-width: 12rem">
                <template #body="{ data }">
                    <div class="flex space-between justify-between items-center">
                        <div class="flex flex-col">{{ data.subdomain }}
                            <Tag :value="statuses[data.status]" :severity="getSeverity(statuses[data.status])" />
                        </div>
                        <div class="flex flex-col items-start">
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Frontend"
                                :href="'https://' + data.subdomain + '.rdsm2.bsscommerce.com/'" target="_blank"
                                rel="noopener" />
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Admin"
                                :href="'https://' + data.subdomain + '.rdsm2.bsscommerce.com/admin'" target="_blank"
                                rel="noopener" />
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Adminer"
                                :href="'https://' + data.subdomain + '.rdsm2.bsscommerce.com/svc-adminer'"
                                target="_blank" rel="noopener" />
                            <Button as="a" icon="pi pi-external-link" variant="link" label="Log"
                                :href="logLink + 'rdsm2/' + data.latestBuild + '/pipeline-console/'" target="_blank"
                                rel="noopener" />
                        </div>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"
                        placeholder="Search by subdomain" />
                </template>
            </Column>
            <Column header="Access" field="access">
                <template #body="{ data }">
                    <div>
                        <div class="mt-2"><strong>Username:</strong> {{ data.username }}</div>
                        <div class="mt-2"><strong>Password:</strong> {{ data.pass }}</div>
                        <div class="mt-2"><strong>Host:</strong> rdsm2.bsscommerce.com</div>
                        <div class="mt-2"><strong>Port:</strong> 2222</div>
                        <div class="mt-2"><strong>Command:</strong><br>docker exec -it cli-{{ data.username }}-docker bash
                        </div>
                    </div>
                </template>
            </Column>
            <Column header="Magento Version" filterField="magentoVersion" :filterMenuStyle="{ width: '15rem' }">
                <template #body="{ data }">
                    {{ data.magentoVersion }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" />
                </template>
            </Column>
            <Column header="Modules">
                <template #body="{ data }">
                    <div style="white-space: pre;">- {{ formatModule(data.modules) }}</div>
                </template>
            </Column>
            <Column field="created_by" header="Created By">
                <template #body="{ data }">
                    {{ data.created_by }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" />
                </template>
            </Column>
            <!-- <Column field="status" header="Status" :showFilterMenu="false">
                <template #body="{ data }">
                    <Tag :value="statuses[data.status]" :severity="getSeverity(statuses[data.status])" />
                </template>
            </Column> -->
            <Column header="Action">
                <template #body="{ data }">
                    <div>
                        <ConfirmPopup group="headless">
                            <template #container="{ message, acceptCallback, rejectCallback }">
                                <div class="rounded p-4">
                                    <span>{{ message.message }}</span>
                                    <div class="flex items-center gap-2 mt-4">
                                        <Button label="Confirm" @click="acceptCallback" size="small"></Button>
                                        <Button label="Cancel" outlined @click="rejectCallback" severity="secondary"
                                            size="small" text></Button>
                                    </div>
                                </div>
                            </template>
                        </ConfirmPopup>
                        <div class="flex flex-col" v-if="!progressDevsites[data.subdomain]">
                            <Button label="Start" icon="pi pi-caret-right" severity="success" raised
                                @click="startDevsite(data)">
                            </Button>
                            <Button label="Stop" icon="pi pi-stop-circle" severity="secondary" raised
                                @click="stopDevsite($event, data)">
                            </Button>
                            <Button label="Delete" icon="pi pi-times" severity="danger" raised
                                @click="deleteDevsite($event, data)">
                            </Button>
                        </div>
                        <ProgressBar style="height: 1rem" :value="progress" :showValue="true"
                            v-if="progressDevsites[data.subdomain]">
                        </ProgressBar>
                    </div>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { Rdsm2ModelService } from '@/service/devsite/ModelService';
import { FilterMatchMode } from '@primevue/core/api';
import { onMounted, ref, reactive } from 'vue';
import { useToast } from "primevue/usetoast";
import { useConfirm } from "primevue/useconfirm";
import { api } from '@/service/HelperService';
import { getCookie } from '@/service/HelperService';

const toast = useToast();
const confirm = useConfirm();
const logLink = reactive(import.meta.env.VITE_BASE_URL + 'jenkins/job/')
const formatDate = (value) => {
    return new Date(value).toLocaleString('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).replace(/\//g, '-');
};
const devsites = ref();
const filters = ref({
    date: { value: null, matchMode: FilterMatchMode.CONTAINS },
    subdomain: { value: null, matchMode: FilterMatchMode.CONTAINS },
    created_by: { value: null, matchMode: FilterMatchMode.CONTAINS },
    status: { value: null, matchMode: FilterMatchMode.CONTAINS },
    magentoVersion: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const statuses = reactive({
    0: 'stopped',
    1: 'active',
    2: 'creating',
    3: 'updating',
    4: 'starting',
    5: 'stopping',
    6: 'deleting'
});

const loadingDevsite = ref(true);

const userId = parseInt(getCookie('userId'));

onMounted(() => {
    Rdsm2ModelService.getListDevsites().then((data) => {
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

const formatModule = (rawData) => {
    return rawData?.replace(/,/g, '\n- ');
}

const progress = ref(0);
const progressBar = ref(false);
const START_TIMEOUT = 16000;
const STOP_TIMEOUT = 16000;
const DELETE_TIMEOUT = 20000;

const progressDevsites = ref({});
let progressInterval;

const startDevsite = async (data) => {
    if (!data?.subdomain) {
        throw new Error('Invalid devsite data');
    }

    try {
        progressDevsites.value[data.subdomain] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 4;
        const startTime = Date.now();

        await api.put(`devsite/rdsm2/start`, {
            id: data.id,
            subdomain: data.subdomain,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        await new Promise((resolve) => {
            progressInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                progress.value = Math.round((elapsedTime / START_TIMEOUT) * 100);

                if (elapsedTime >= START_TIMEOUT) {
                    clearInterval(progressInterval);
                    resolve();
                }
            }, 500);
        });

        await Rdsm2ModelService.getListDevsites().then((data) => {
            devsites.value = getListDevsites(data);
            loadingDevsite.value = false;
        });

        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;

        toast.add({
            severity: 'success',
            summary: `Success`,
            detail: `Devsite ${data.subdomain} started successfully`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;
        data.status = 0;
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to start devsite ${data.subdomain}`,
            group: 'br',
            life: 3000
        });
    }
};

const stopDevsite = (event, data) => {
    confirm.require({
        target: event.currentTarget,
        group: 'headless',
        message: `Stop devsite ${data.subdomain} ?`,
        accept: () => {
            stopAction(data);
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Rejected',
                detail: 'No action performed.',
                group: 'br',
                life: 3000
            });
        }
    });
}

const deleteDevsite = (event, data) => {
    confirm.require({
        target: event.currentTarget,
        group: 'headless',
        message: `Delete devsite ${data.subdomain} ?`,
        accept: () => {
            deleteAction(data);
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Rejected',
                detail: 'Decline deletion.',
                group: 'br',
                life: 3000
            });
        }
    });
}

const stopAction = async (data) => {
    if (!data?.subdomain) {
        throw new Error('Invalid devsite data');
    }

    try {
        progressDevsites.value[data.subdomain] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 5;
        const startTime = Date.now();

        await api.put(`devsite/rdsm2/stop`, {
            id: data.id,
            subdomain: data.subdomain,
            userId: userId
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        await new Promise((resolve) => {
            progressInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                progress.value = Math.round((elapsedTime / STOP_TIMEOUT) * 100);

                if (elapsedTime >= STOP_TIMEOUT) {
                    clearInterval(progressInterval);
                    resolve();
                }
            }, 500);
        });

        await Rdsm2ModelService.getListDevsites().then((data) => {
            devsites.value = getListDevsites(data);
            loadingDevsite.value = false;
        });

        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: `Devsite ${data.subdomain} stopped successfully`,
            group: 'br',
            life: 5000
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;
        data.status = 0;
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to stop devsite ${data.subdomain}`,
            group: 'br',
            life: 3000
        });
    }
};

const deleteAction = async (data) => {
    if (!data?.subdomain) {
        throw new Error('Invalid devsite data');
    }

    try {
        progressDevsites.value[data.subdomain] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 6;
        const startTime = Date.now();

        await api.delete(`devsite/rdsm2/delete`, {
            data: {
                id: data.id,
                subdomain: data.subdomain,
                userId: userId
            }
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        await new Promise((resolve) => {
            progressInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                progress.value = Math.round((elapsedTime / DELETE_TIMEOUT) * 100);

                if (elapsedTime >= DELETE_TIMEOUT) {
                    clearInterval(progressInterval);
                    resolve();
                }
            }, 500);
        });

        await Rdsm2ModelService.getListDevsites().then((data) => {
            devsites.value = getListDevsites(data);
            loadingDevsite.value = false;
        });

        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;
        toast.add({
            severity: 'info',
            summary: 'FYI',
            detail: `Devsite ${data.subdomain} deleted`,
            group: 'br',
            life: 3000
        });
    } catch (error) {
        clearInterval(progressInterval);
        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;
        data.status = 0;
        console.log(error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to delete devsite ${data.subdomain}`,
            group: 'br',
            life: 3000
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
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    z-index: 1000;
}

.progress-text {
    display: block;
    margin-top: 8px;
    font-size: 14px;
    color: #666;
}
</style>
