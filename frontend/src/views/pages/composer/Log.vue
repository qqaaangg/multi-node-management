
<template>
    <LogTable :logs="logs"></LogTable>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { LogService } from '@/service/LogService';
import LogTable from "@/components/magento/LogTable.vue";

onMounted(() => {
    LogService.getComposerLog().then(data => logs.value = data);
});

const logs = ref();
</script>
