<template>
  <VueMonacoEditor
    :value="currentValue"
    :language="language"
    :theme="theme"
    :options="mergedOptions"
    :height="height"
    @update:value="onUpdate"
    @mount="onMount"
  />
</template>

<script>
import { VueMonacoEditor } from "@guolao/vue-monaco-editor";

export default {
  name: "MonacoEditor",
  components: { VueMonacoEditor },
  props: {
    value: { type: String, default: "" },
    modelValue: { type: String, default: undefined },
    language: { type: String, default: "javascript" },
    theme: { type: String, default: "vs" },
    options: { type: Object, default: () => ({}) },
    height: { type: [String, Number], default: "200px" }
  },
  emits: ["input", "update:modelValue", "editorDidMount"],
  computed: {
    currentValue() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    mergedOptions() {
      return {
        automaticLayout: true,
        minimap: { enabled: false },
        ...this.options
      };
    }
  },
  methods: {
    onUpdate(val) {
      this.$emit("input", val);
      this.$emit("update:modelValue", val);
    },
    onMount(editor) {
      this.$emit("editorDidMount", editor);
    }
  }
};
</script>
