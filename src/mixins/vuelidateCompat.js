import { useVuelidate } from "@vuelidate/core";

/**
 * Options-API mixin that exposes Vuelidate 2 as `v$` and aliases `$v`
 * for generated Json2Vue templates.
 */
export default {
  setup() {
    return {
      v$: useVuelidate()
    };
  },
  created() {
    Object.defineProperty(this, "$v", {
      get: () => this.v$,
      configurable: true
    });
  }
};
