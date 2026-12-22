<template>
  <div>
    <label class="typo__label">{{ label }}</label>

    <multiselect
      v-model="currentValue"
      :placeholder="$t('Select...')"
      :show-labels="false"
      :options="options.map(option => option.value)"
      :custom-label="getLabelFromValue"
    >
      <template #noResult>
        {{ $t('No elements found. Consider changing the search query.') }}
      </template>
      <template #noOptions>
        {{ $t('No Data Available') }}
      </template>
    </multiselect>
    <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
  </div>
</template>

<script>

export default {
  inheritAttrs: false,
  props: ['label', 'helper', 'formConfig', 'currentPage', 'value', 'modelValue'],
  emits: ['input', 'update:modelValue'],
  computed: {
    currentValue: {
      get() {
        return this.modelValue !== undefined ? this.modelValue : this.value;
      },
      set(val) {
        this.$emit('input', val);
        this.$emit('update:modelValue', val);
      },
    },
    options() {
      const pages = this.formConfig || [];
      return Object.keys(pages)
        .filter((page) => String(page) !== String(this.currentPage))
        .map((page) => ({
          value: page,
          content: pages[page]?.name ?? `Page ${page}`,
        }));
    },
  },
  methods: {
    getLabelFromValue(value) {
      const selectedOption = this.options.find(option => option.value == value);
      return selectedOption ? selectedOption.content : null;
    },
  },
};
</script>
