export default {
  props: {
    modelValue: { default: undefined }
  },
  computed: {
    currentValue() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    nativeAttrs() {
      return Object.fromEntries(
        Object.entries(this.$attrs).filter(([key]) => key.slice(0, 2) !== "on")
      );
    }
  },
  methods: {
    emitModel(value) {
      this.$emit("input", value);
      this.$emit("update:modelValue", value);
    }
  }
};
