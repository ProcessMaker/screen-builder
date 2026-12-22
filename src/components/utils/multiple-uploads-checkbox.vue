<template>
  <label class="d-flex align-items-center mb-0">
    <input v-model="selected" type="checkbox" class="mr-2" />
    {{ $t('Upload multiple files') }}
  </label>
</template>

<script>
export default {
  name: 'MultipleUploadsCheckbox',
  props: ['value', 'modelValue'],
  emits: ['input', 'update:modelValue'],
  data() {
    return {
      selected: false,
    };
  },
  watch: {
    value: {
      handler() {
        this.syncSelected();
      },
      immediate: true,
    },
    modelValue: {
      handler() {
        this.syncSelected();
      },
      immediate: true,
    },
    selected() {
      this.$emit('input', this.selected);
      this.$emit('update:modelValue', this.selected);
    },
  },
  methods: {
    syncSelected() {
      const v = this.modelValue !== undefined ? this.modelValue : this.value;
      this.selected = Boolean(v);
    },
  },
};
</script>