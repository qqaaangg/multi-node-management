<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="shopifyApps" paginator :rows="10" dataKey="id" filterDisplay="row"
            :loading="loadingDevsite" :showGridlines="true">
            <template #empty> No app found. </template>
            <template #loading> Loading... Please wait. </template>
            <template #header>
                <div class="flex justify-end">
                    <span>
                        <Tag :value="'Active: ' + shopifyApps?.filter(site => site.status === 1).length || 0"
                            severity="success" />|
                        <Tag :value="'Total: ' + shopifyApps?.filter(site => (site.status === 1 || site.status === 0)).length || 0"
                            severity="info" />
                    </span>
                </div>
            </template>
            <Column field="date" header="Date" style="min-width: 8rem">
                <template #body="{ data }">
                    {{ formatDate(data.createdAt) }}
                </template>
            </Column>
            <Column field="shopifyAppName" header="Shopify App" filterField="shopifyAppName">
                <template #body="{ data }">
                    <div class="flex space-between justify-between items-center">
                        <div class="flex flex-col items-start">{{ data.shopifyAppName }}
                            <Tag :value="statuses[data.status]" :severity="getSeverity(statuses[data.status])" />
                        </div>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"
                        placeholder="Search by shopify app" />
                </template>
            </Column>
            <Column header="App Source" filterField="appName" :filterMenuStyle="{ width: '15rem' }">
                <template #body="{ data }">
                    {{ data.appName }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" />
                </template>
            </Column>
            <Column header="Domain" filterField="subdomain" :filterMenuStyle="{ width: '15rem' }">
                <template #body="{ data }">
                    <div class="flex flex-col items-start">
                        {{ data.subdomain }}.rdsm2.bsscommerce.com
                        <Button as="a" icon="pi pi-external-link" variant="link" label="Adminer"
                            :href="'https://' + data.subdomain + '.rdsm2.bsscommerce.com/svc-adminer'" target="_blank"
                            rel="noopener" />
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" />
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
            <Column header="Action">
                <template #body="{ data }">
                    <div v-if="actionColumn(data.status)">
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
                        <div class="flex items-center justify-around" v-if="!progressDevsites[data.subdomain]">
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
import { DevsiteModelService } from '@/service/shopify/AppService';
import { FilterMatchMode } from '@primevue/core/api';
import { onMounted, ref, reactive } from 'vue';
import { useToast } from "primevue/usetoast";
import { useConfirm } from "primevue/useconfirm";
import { api } from '@/service/HelperService';
import { getCookie } from '@/service/HelperService';

const toast = useToast();
const confirm = useConfirm();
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
const shopifyApps = ref();
const filters = ref({
    date: { value: null, matchMode: FilterMatchMode.CONTAINS },
    appName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    shopifyAppName: { value: null, matchMode: FilterMatchMode.CONTAINS },
    subdomain: { value: null, matchMode: FilterMatchMode.CONTAINS },
    created_by: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const statuses = reactive({
    0: 'stopped',
    1: 'active',
    2: 'deleted',
    3: 'creating',
    4: 'updating',
    5: 'starting',
    6: 'stopping',
    7: 'deleting'
});

const actionColumn = (status) => {
    return (status !== 2) ? true : false;
}

const loadingDevsite = ref(true);

const userId = parseInt(getCookie('userId'));

onMounted(() => {
    DevsiteModelService.getListDevsite().then((data) => {
        shopifyApps.value = getListDevsite(data);
        loadingDevsite.value = false;
    });
});

const getListDevsite = (data) => {
    return [...(data || [])].map((d) => {
        d.created_at = new Date(d.created_at);

        return d;
    });
};

const getSeverity = (status) => {
    switch (status) {
        case 'active':
            return 'success';

        case 'deleting':
            return 'danger';

        case 'stopped':
            return 'secondary';

        case 'deleted':
            return 'contrast';
    }
    return 'info';
}

const progress = ref(0);
const progressBar = ref(false);
const START_TIMEOUT = 36000;
const STOP_TIMEOUT = 16000;
const DELETE_TIMEOUT = 20000;

const progressDevsites = ref({});
let progressInterval;

const startDevsite = async (data) => {
    if (!data?.subdomain) {
        throw new Error('Invalid app devsite');
    }

    try {
        progressDevsites.value[data.subdomain] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 5;
        const startTime = Date.now();

        await api.put(`shopify-app/devsite/start`, {
            id: data.id,
            username: data.subdomain,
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

        await DevsiteModelService.getListDevsite().then((data) => {
            shopifyApps.value = getListDevsite(data);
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
        message: `Stop ${data.subdomain} ?`,
        accept: () => {
            stopAction(data);
        },
        reject: () => {
        }
    });
}

const deleteDevsite = (event, data) => {
    confirm.require({
        target: event.currentTarget,
        group: 'headless',
        message: `Delete ${data.subdomain} ?`,
        accept: () => {
            deleteAction(data);
        },
        reject: () => {
        }
    });
}

const stopAction = async (data) => {
    if (!data?.subdomain) {
        throw new Error('Invalid app devsite');
    }

    try {
        progressDevsites.value[data.subdomain] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 6;
        const startTime = Date.now();

        await api.put(`shopify-app/devsite/stop`, {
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

        await DevsiteModelService.getListDevsite().then((data) => {
            shopifyApps.value = getListDevsite(data);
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
            detail: `Failed to stop ${data.subdomain}`,
            group: 'br',
            life: 3000
        });
    }
};

const deleteAction = async (data) => {
    if (!data?.subdomain) {
        throw new Error('Invalid app devsite');
    }

    try {
        progressDevsites.value[data.subdomain] = true;
        progress.value = 0;
        progressBar.value = true;
        data.status = 7;
        const startTime = Date.now();

        await api.delete(`shopify-app/devsite/delete`, {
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

        await DevsiteModelService.getListDevsite().then((data) => {
            shopifyApps.value = getListDevsite(data);
            loadingDevsite.value = false;
        });

        progressDevsites.value[data.subdomain] = false;
        progressBar.value = false;
        toast.add({
            severity: 'success',
            summary: 'Success',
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
            detail: `Failed to delete ${data.subdomain}`,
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
