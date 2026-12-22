<template>
  <input
    v-maska="maskaOptions"
    class="form-control"
    :value="displayValue"
    :type="type"
    :disabled="disabled"
    :readonly="readonly"
    :placeholder="placeholder"
    v-bind="nativeAttrs"
    @maska="onMaska"
  />
</template>

<script>
import { vMaska } from "maska/vue";

export default {
  name: "TheMask",
  directives: { maska: vMaska },
  inheritAttrs: false,
  props: {
    value: { type: [String, Number], default: "" },
    modelValue: { type: [String, Number], default: undefined },
    mask: { type: [String, Array, Object], default: null },
    masked: { type: Boolean, default: true },
    type: { type: String, default: "text" },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
    placeholder: { type: String, default: null },
    tokens: { type: Object, default: null }
  },
  emits: ["input", "update:modelValue"],
  computed: {
    displayValue() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    maskaOptions() {
      const mask = Array.isArray(this.mask) ? this.mask[0] : this.mask;
      if (mask && typeof mask === "object" && !Array.isArray(mask)) {
        return mask;
      }
      return {
        mask: mask || "",
        eager: true
      };
    },
    nativeAttrs() {
      return Object.fromEntries(
        Object.entries(this.$attrs).filter(([key]) => key.slice(0, 2) !== "on")
      );
    }
  },
  methods: {
    onMaska(event) {
      const detail = event.detail || {};
      const val = this.masked ? detail.masked : detail.unmasked;
      this.$emit("input", val);
      this.$emit("update:modelValue", val);
    }
  }
};
</script>
