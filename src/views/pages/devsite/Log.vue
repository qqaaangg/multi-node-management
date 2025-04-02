<template>
    <div class="card">
        <DataTable :value="logs" v-model:filters="filters" paginator :rows="20" dataKey="id" filterDisplay="row" :loading="loading">
            <template #empty> No logs available. </template>
            <template #loading> Loading... Please wait. </template>
            <Column field="date" header="Date">
                <template #body="{ data }">
                    {{ formatDate(data.created_at) }}
                </template>
            </Column>
            <Column field="name" header="Site" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by subdomain" />
                </template>
            </Column>
            <Column field="created_by" header="Member" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.created_by }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by member" />
                </template>
            </Column>
            <Column field="description" header="Action" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.description }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" />
                </template>
            </Column>
            <Column field="link" header="Log" style="min-width: 12rem">
                <template #body="{ data }">
                    <Button as="a" icon="pi pi-external-link" variant="link" :label="data.link" :href="data.link" target="_blank" rel="noopener" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { LogService } from '@/service/devsite/LogService';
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
const logs = ref();
const filters = ref({
    date: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    created_by: { value: null, matchMode: FilterMatchMode.CONTAINS },
    description: { value: null, matchMode: FilterMatchMode.CONTAINS }
});
const loading = ref(true);

onMounted(() => {
    LogService.getDevsiteList().then((data) => {
            logs.value = getLogs(data);
            loading.value = false;
        }); 
});
const getLogs = (data) => {
    return [...(data || [])].map((d) => {
        d.created_at = new Date(d.created_at);

        return d;
    });
};

</script>
