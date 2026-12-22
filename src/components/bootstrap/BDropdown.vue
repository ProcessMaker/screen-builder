<template>
  <div class="dropdown" :class="{ show: open }" v-click-outside="close">
    <button
      class="btn dropdown-toggle"
      :class="[`btn-${variant}`, size ? `btn-${size}` : null]"
      type="button"
      :disabled="disabled"
      aria-haspopup="true"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <slot name="button-content">{{ text }}</slot>
    </button>
    <div class="dropdown-menu" :class="{ show: open, 'dropdown-menu-right': right }">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "BDropdown",
  props: {
    text: { type: String, default: "" },
    variant: { type: String, default: "secondary" },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    right: { type: Boolean, default: false },
    dropright: { type: Boolean, default: false }
  },
  data() {
    return { open: false };
  },
  methods: {
    toggle() {
      this.open = !this.open;
    },
    close() {
      this.open = false;
    }
  },
  directives: {
    clickOutside: {
      mounted(el, binding) {
        el._clickOutside = (event) => {
          if (!el.contains(event.target)) {
            binding.value(event);
          }
        };
        document.addEventListener("click", el._clickOutside);
      },
      unmounted(el) {
        document.removeEventListener("click", el._clickOutside);
      }
    }
  }
};
</script>
