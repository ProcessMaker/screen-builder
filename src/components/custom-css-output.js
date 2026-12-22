import { h } from "vue";

export default {
  name: "custom-css-output",
  render() {
    const children = this.$slots.default ? this.$slots.default() : [];
    return h("style", {}, children);
  }
};
