<template>
  <b-modal
    ref="modal"
    size="lg"
    id="custom-css"
    :title="$t('Custom CSS')"
    @ok="save"
    @cancel="close"
    @hide="hide"
    cancel-variant="btn btn-outline-secondary"
    ok-variant="btn btn-secondary ml-2"
    no-close-on-backdrop
    :ok-title="$t('Save')"
    :cancel-title="$t('Cancel')"
    header-close-content="&times;"
  >
    <p>{{ $t("You can set CSS Selector names in the inspector. Use them here with [selector='my-selector']") }}</p>
    <div class="editor">
      <monaco-editor :options="monacoOptions" class="monaco" v-model="innerValue" data-cy="monaco-editor"/>
    </div>

    <b-alert :show="cssErrors != ''" variant="danger">
      <pre>{{ cssErrors }}</pre>
    </b-alert>
    <template #modal-cancel><div data-cy="cancel-button">{{ $t('Cancel') }}</div></template>
    <template #modal-ok><div data-cy="save-button">{{ $t('Save') }}</div></template>
  </b-modal>
</template>

<script>
import MonacoEditor from '@/components/common/MonacoEditor.vue';
export default {
  inheritAttrs: false,
  props: ['value', 'modelValue', 'cssErrors'],
  components: { MonacoEditor },
  data() {
    return {
      saveValue: '',
      innerValue: '',
      monacoOptions: {
        language: 'css',
        automaticLayout: true,
        minimap: { enabled: false },
      },
    };
  },
  emits: ['input', 'update:modelValue'],
  computed: {
    boundCss() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
  },
  watch: {
    innerValue(value) {
      this.$emit('input', value);
      this.$emit('update:modelValue', value);
    },
  },
  methods: {
    show() {
      this.innerValue = this.boundCss || '';
      this.saveValue = this.boundCss || '';
      this.$refs.modal.show();
    },
    close() {
      this.$refs.modal.hide();
    },
    hide() {
      this.innerValue = this.saveValue;
      this.$emit('input', this.saveValue);
      this.$emit('update:modelValue', this.saveValue);
    },
    save() {
      this.saveValue = this.innerValue;
      this.$emit('input', this.saveValue);
      this.$emit('update:modelValue', this.saveValue);
      this.$refs.modal.hide();
    },
  },
};
</script>

<style lang="scss" scoped>
.editor {
  width: 100%;
  height: 300px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 5px;

  .monaco {
    height: 97%;
    margin: 3px;
  }
}
</style>
