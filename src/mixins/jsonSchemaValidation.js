/**
 * Minimal Vue 3 replacement for vue-vuelidate-jsonschema mixin.
 * Expects the component to expose a `schema` data/computed used by generated screens.
 */
export default {
  computed: {
    // Keep schema validation branch available for generated `$v.schema.*` paths.
    // Actual rules come from ScreenBase.validations() / ValidationsFactory.
  }
};
