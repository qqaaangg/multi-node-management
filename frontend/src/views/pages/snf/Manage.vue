<template>
    <BlockUI :blocked="isLoading" :fullScreen="true"></BlockUI>
    <ProgressSpinner v-show="isLoading" class="overlay" />
    <div class="card flex justify-center">
        <div class="grid lg:grid-cols-1 gap-4 w-1/2">
            <Tabs value="index-pre-store">
                <TabList class="flex justify-center">
                    <Tab value="index-pre-store">Index Per Store</Tab>
                    <Tab value="go-live">Go Live</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="index-pre-store">
                        <div class="m-auto bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20 rounded-lg flex flex-col items-center">
                            <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Index
                                Size Per Shop</h2>

                            <Form @submit="getIndexPerStore" class="grid lg:grid-cols-1 gap-4 w-1/2">
                                <div>
                                    <Button type="submit" class="mt-4 w-full" severity="info" label="Submit" />
                                </div>
                            </Form>
                            <ResultLog :param="resultBlock" />
                        </div>
                    </TabPanel>
                    <TabPanel value="go-live">
                        <div class="m-auto bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20 rounded-lg flex flex-col items-center">
                            <h2 class="text-3xl font-bold mb-12 text-surface-900 dark:text-surface-0 text-center">Go
                                Live</h2>
                            <Button type="submit" class="w-1/2 mt-4" severity="primary" label="Submit"
                                @click="goLive($event)" />

                            <ResultLog :param="resultBlock" />
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </div>
        <ConfirmDialog>
            <template #container="{ message, acceptCallback, rejectCallback }">
                <div class="flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded">
                    <div class="rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24">
                        <i class="pi pi-truck !text-4xl"></i>
                    </div>
                    <span class="font-bold text-2xl block mb-2 mt-6">{{ message.header }}</span>
                    <p class="mb-0">{{ message.message }}</p>
                    <div class="flex items-center gap-2 mt-6">
                        <Button label="Confirm" @click="acceptCallback" class="w-32"></Button>
                        <Button label="Cancel" outlined @click="rejectCallback" class="w-32"></Button>
                    </div>
                </div>
            </template>
        </ConfirmDialog>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import { ActionService } from "@/service/shopify/SnfService";
import ResultLog from "@/components/shopify-app/ResultLog.vue";
import { useConfirm } from "primevue/useconfirm";

const confirm = useConfirm();

const isLoading = ref(false);
const CONFIG_SETUP = 8000;
const resultBlock = ref({
    "visible": false,
    "success": "",
    "link": "",
    "link_log": "",
    "message": ""
});

const goLive = async (event) => {
    console.log('Go Live clicked');
    confirm.require({
        target: event.currentTarget,
        header: 'Confirmation',
        message: 'Go live Findter Custom Filter & Search app?',
        position: 'top',
        accept: () => {
            actionGoLive();
        },
        reject: () => {
        }
    });
}


const actionGoLive = async (e) => {
    if (e.valid) {
        isLoading.value = true;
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
                "message": result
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
    if (result.link_log) {
        resultBlock.value = {
            "visible": true,
            "success": true,
            "link_log": result.link_log,
            "message": "Successfully."
        }
    } else {
        resultBlock.value = {
            "visible": true,
            "success": false,
            "link_log": result,
            "message": `${result}`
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
