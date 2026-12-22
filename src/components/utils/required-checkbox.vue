<template>
  <label class="d-flex align-items-center mb-0">
    <input v-model="required" type="checkbox" class="mr-2" />
    {{ $t('Required') }}
  </label>
</template>

<script>
export default {
  name: 'RequiredCheckbox',
  props: ['value', 'modelValue'],
  emits: ['input', 'update:modelValue'],
  data() {
    return {
      required: false,
    };
  },
  watch: {
    value: {
      handler() {
        this.syncRequired();
      },
      immediate: true,
    },
    modelValue: {
      handler() {
        this.syncRequired();
      },
      immediate: true,
    },
    required() {
      const next = this.required ? 'required' : '';
      this.$emit('input', next);
      this.$emit('update:modelValue', next);
    },
  },
  methods: {
    syncRequired() {
      const v = this.modelValue !== undefined ? this.modelValue : this.value;
      this.required = v === 'required';
    },
  },
};
</script>