<template>
    <div class="card">
        <DataTable :value="logs" paginator :rows="5" dataKey="id" filterDisplay="row" :loading="loading">
            <template #empty> No logs available. </template>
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
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by subdomain" />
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
    created_by: { value: null, matchMode: FilterMatchMode.CONTAINS }
});
const loading = ref(true);

onMounted(() => {
    LogService.getListDevsites().then((data) => {
            logs.value = getListDevsites(data);
            loading.value = false;
        });
});
const getListDevsites = (data) => {
    return [...(data || [])].map((d) => {
        d.created_at = new Date(d.created_at);

        return d;
    });
};

</script>
