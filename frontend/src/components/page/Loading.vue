<template>
    <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
    <ProgressSpinner v-show="isLoading" class="overlay"/>
</template>

<script setup>
import { computed, defineProps } from 'vue';
const props = defineProps({
    isLoading: {
        type: Boolean,
        required: true
    }
})
const isLoading = computed(() => props.isLoading);
</script>

<style scoped>

.overlay {
    position:fixed !important;
    top: 0;
    left: 0;
    width: 100% !important;
    height: 100% !important;
    z-index: 100;
}

</style>