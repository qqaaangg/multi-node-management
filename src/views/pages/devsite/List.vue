<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="devsites" paginator :rows="5" dataKey="id" filterDisplay="row" :loading="loading" :showGridlines="true">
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
                        <div class="mt-2"><strong>Username:</strong> <code>{{ data.username }}</code></div>
                        <div class="mt-2"><strong>Username:</strong> <code>{{ data.password }}</code></div>
                        <div class="mt-2"><strong>Username:</strong> <code>rdsm2.bsscommerce.com</code></div>
                        <div class="mt-2"><strong>Username:</strong> <code>2222</code></div>
                        <!-- <div class="mt-2"><strong>Password:</strong> {{ data.password }}</div>
                        <div class="mt-2"><strong>Host:</strong> rdsm2.bsscommerce.com</div>
                        <div class="mt-2"><strong>Port:</strong> 2222</div>
                        <div class="mt-2"><strong>Command:</strong> denv shell</div> -->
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
                    <ButtonGroup>
                        <Button v-if="!data.status.includes('ing') && data.status === 'stopped'" label="Start" icon="pi pi-caret-right" severity="success" />
                        <Button v-if="!data.status.includes('ing') && data.status === 'active'" label="Stop" icon="pi pi-stop-circle" severity="secondary" />
                        <Button v-if="!data.status.includes('ing')" label="Delete" icon="pi pi-times" severity="danger"/>
                    </ButtonGroup>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { DevsiteDenvService } from '@/service/DevsiteDenvService';
import { FilterMatchMode } from '@primevue/core/api';
import { onMounted, ref } from 'vue';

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
const loading = ref(true);

onMounted(() => {
    DevsiteDenvService.getListDevsites().then((data) => {
            devsites.value = getListDevsites(data);
            loading.value = false;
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

</script>
