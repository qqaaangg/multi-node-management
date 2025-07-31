<!-- src/components/magento/LogTable.vue -->
<template>
    <div class="card">
        <DataTable :value="data" :rows="10" :rowsPerPageOptions="[10, 20, 50]"
            :globalFilterFields="['name', 'createdBy', 'action']" v-model:filters="filters" filterDisplay="row"
            paginator resizableColumns columnResizeMode="fit" showGridlines tableStyle="min-width: 50rem">
            <template #empty> No data found. </template>
            <template #loading> Loading data. Please wait. </template>
            <Column field="createdAt" header="Time">
                <template #body="{ data }">
                    {{ formatDate(data.createdAt) }}
                </template>
            </Column>
            <Column field="createdBy" header="Member" sortable>
                <template #body="{ data }">
                    {{ data.createdBy }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"
                        placeholder="Search by member" />
                </template>
            </Column>
            <Column field="name" header="Name" sortable>
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"
                        placeholder="Search by name" />
                </template>
            </Column>
            <Column field="action" header="Action" sortable>
                <template #body="{ data }">
                    {{ data.action }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()"
                        placeholder="Search by action" />
                </template>
            </Column>
            <Column field="detail" header="Log">
                <template #body="{ data }">
                    <template v-if="data.detail && data.detail.startsWith('https://')">
                        <Button as="a" icon="pi pi-external-link" variant="link" :label="data.detail"
                            :href="data.detail" target="_blank" rel="noopener" />
                    </template>
                    <template v-else>
                        {{ data.detail }}
                    </template>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { computed, defineProps, ref } from 'vue'
import { FilterMatchMode } from '@primevue/core/api';
const props = defineProps({
    logs: {
        type: Array,
        required: true
    }
})
const data = computed(() => props.logs);

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    createdBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
    action: { value: null, matchMode: FilterMatchMode.CONTAINS },
});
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
</script>
