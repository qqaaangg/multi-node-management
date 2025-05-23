<!-- src/components/magento/ResultLog.vue -->
<template>
  <div v-if="visible">
    <Fieldset legend="Result" v-if="success">
      <p class="m-0">Status: <span class="font-bold text-blue-500">processing</span></p>
      <span>Link log: 
        <Button
          as="a"
          icon="pi pi-external-link"
          variant="link"
          label="Jenkins Log"
          :href="link_log"
          target="_blank"
          rel="noopener" />
      </span>
      <p>Access: devbss/bss123@#</p>
      <hr>
      <span>Link admin: 
        <Button
          as="a"
          icon="pi pi-external-link"
          variant="link" label="Link Admin"
          :href="link"
          target="_blank"
          rel="noopener" />
      </span>
      <p>Access: {{ access }}</p>
    </Fieldset>
    <Fieldset legend="Result" v-if="!success">
      <p class="m-0">Status: <span class="font-bold text-red-500">failed</span></p>
      <p class="m-0">Error: 
      </p>
      <code>
            {{ message }}
        </code>
    </Fieldset>
  </div>
</template>
<script setup>
import { computed, defineProps } from 'vue'
const props = defineProps({
  param: {
    type: Object,
    required: true
  }
})
const visible = computed(() => props.param.visible);
const success = computed(() => props.param.success);
const link = computed(() => props.param.link);
const message = computed(() => props.param.message);
const link_log = computed(() => props.param.link_log);
const access = computed(() => props.param.access) || 'admin/admin123';
</script>