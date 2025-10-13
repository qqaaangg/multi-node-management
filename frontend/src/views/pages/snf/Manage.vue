<template>
    <div class="card flex justify-center">
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <Tabs value="index-pre-store">
                <TabList class="flex justify-center">
                    <Tab value="index-pre-store">Index Per Store</Tab>
                    <Tab value="go-live">Go Live</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="index-pre-store">
                        <div class="m-auto bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20 rounded-lg">
                            <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
                            <ProgressSpinner v-show="isLoading" class="overlay" />
                            <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Index
                                Size Per Shop</h2>

                            <Form @submit="getIndexPerStore" class="grid lg:grid-cols-1 gap-4 w-full">
                                <div>
                                    <Button type="submit" class="w-full mt-4" severity="info" label="Submit" />
                                </div>
                            </Form>
                            <ResultLog :param="resultBlock" />
                        </div>
                    </TabPanel>
                    <TabPanel value="go-live">
                        <div class="m-auto bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20 rounded-lg">
                            <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
                            <ProgressSpinner v-show="isLoading" class="overlay" />
                            <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Go
                                Live Mannually</h2>

                            <Form @submit="goLive" class="grid lg:grid-cols-1 gap-4 w-full">
                                <div>
                                    <Button type="submit" class="w-full mt-4" severity="primary" label="Submit" />
                                </div>
                            </Form>
                            <div v-if="resultBlock.visible">
                                <Fieldset legend="Result" v-if="resultBlock.success">
                                    <p class="m-0">Status: <span class="font-bold text-blue-500">processing</span></p>
                                    <span>Link log:
                                        <Button as="a" icon="pi pi-external-link" variant="link" label="Jenkins Log"
                                            :href="resultBlock.link_log" target="_blank" rel="noopener" />
                                    </span>
                                    <p>Access: devbss/bss123@#</p>
                                </Fieldset>
                                <Fieldset legend="Result" v-if="!resultBlock.success">
                                    <p class="m-0">Status: <span class="font-bold text-red-500">failed</span></p>
                                    <p class="m-0">Error:
                                    </p>
                                    <code>
                                        {{ resultBlock.message }}
                                    </code>
                                </Fieldset>
                            </div>
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import { ActionService } from "@/service/shopify/SnfService";
import ResultLog from "@/components/magento/ResultLog.vue";

const isLoading = ref(false);
const CONFIG_SETUP = 4000;
const resultBlock = ref({
    "visible": false,
    "success": "",
    "link": "",
    "link_log": "",
    "message": ""
});

const goLive = async (e) => {
    if (e.valid) {
        setTimeout(() => {
            isLoading.value = false;
        }, CONFIG_SETUP);
        const result = await ActionService.goLive();
        if (result.data) {
            resultBlock.value = {
                "visible": true,
                "success": true,
                "link_log": result.data.data.link_log,
                "message": "Successfully."
            }
        } else {
            resultBlock.value = {
                "visible": true,
                "success": false,
                "link_log": result,
                "message": "Pre setup failed."
            }
        }
    }
};
const getIndexPerStore = async () => {
    isLoading.value = true;
    setTimeout(() => {
        isLoading.value = false;
    }, CONFIG_SETUP);
    const result = await ActionService.generateListStoreIndexSize();
    if (result.data) {
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link_log": result,
            "message": "Successfully."
        }
    } else {
        resultBlock.value = {
            "visible": true,
            "success": false,
            "link_log": result,
            "message": "Pre setup failed."
        }
    }
};
</script>

<style scoped>
.overlay {
    position: fixed !important;
    top: 0;
    left: 0;
    width: 100% !important;
    height: 100% !important;
    z-index: 100;
}

.pi-eye {
    transform: scale(1.6);
    margin-right: 1rem;
}

.pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}
</style>
