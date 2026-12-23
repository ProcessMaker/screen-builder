<template>
  <div v-if="missingInDesign" class="alert-danger bg-transparent p-2">
    {{ $t("The linked screen no longer exists.") }}
  </div>
  <vue-form-renderer
    v-else-if="!ancestorScreens.includes(screenTitle)"
    ref="nestedScreen"
    class="form-nested-screen"
    :placeholder="placeholder"
    v-model="data"
    :config="validatedConfig"
    :ancestor-screens="[...ancestorScreens, screenTitle]"
    mode="preview"
    :computed="computed"
    :custom-css="customCSS"
    :watchers="watchers"
    :is-mobile="isMobile"
    debug-context="Nested Screen"
    @css-errors="cssErrors = $event"
    :_parent="_parent"
    :read-only="isDisabled"
  />
</template>

<script>
import VueFormRenderer from '../vue-form-renderer.vue';

const globalObject = typeof window === 'undefined'
  ? global
  : window;

const defaultConfig = [
  {
    name: 'empty',
    items: [],
  },
];

export default {
  components:{
    VueFormRenderer
  },
  inject: {
    nestedScreenReferences: { default: null },
  },
  props: {
    name: String,
    screen: Number,
    value: null,
    validationData: null,
    _parent: null,
    ancestorScreens: {type: Array, default: () => []},
    isMobile: {type: Boolean, default: false},
    disabled: { type: [Boolean, String], default: false },
    readonly: { type: [Boolean, String], default: false },
  },
  data() {
    return {
      localData: {},
      config: defaultConfig,
      computed: [],
      customCSS: null,
      watchers: [],
      screenTitle: null,
    };
  },
  computed: {
    missingInDesign() {
      return this.nestedScreenReferences?.isMissing(this.screen) && this.isInScreenBuilder();
    },
    isDisabled() {
      return Boolean(
        this.disabled === true
        || this.disabled === "true"
        || this.disabled === ""
        || this.readonly === true
        || this.readonly === "true"
        || this.readonly === ""
        || this.$attrs.disabled
      );
    },
    validatedConfig() {
      return this.config && this.config[0] ? this.config : defaultConfig;
    },
    data: {
      get() {
        return this.validationData || this.localData;
      },
      set(data) {
        Object.keys(data).forEach((variable) => {
          this.validationData && this.$set(this.validationData, variable, data[variable]);
        });
      },
    },
    placeholder() {
      return this.screen ? '' : this.$t('Select a screen to nest');
    },
  },
  methods: {
    isInScreenBuilder() {
      let parent = this.$parent;
      while (parent) {
        const { _componentTag: tag, name } = parent.$options;
        if (tag === 'vue-form-builder' || tag === 'VueFormBuilder' || name === 'VueFormBuilder') {
          return true;
        }
        parent = parent.$parent;
      }
      return false;
    },
    isSubmitButton(item) {
      return item.config && item.component === 'FormButton' && item.config.event === 'submit';
    },
    hideSubmitButtons(config) {
      config.forEach(item => {

        //If the element has containers
        if (Array.isArray(item)) {
          this.hideSubmitButtons(item);
        }

        //If the element has items
        if (item.items) {
          this.hideSubmitButtons(item.items);
        }

        //hidden buttons
        if (this.isSubmitButton(item)) {
          item.config.hidden = true;
        }

      });
    },
    disableForm(config) {
      config.forEach(item => {

        //If the element has containers
        if (Array.isArray(item)) {
          this.disableForm(item);
        }

        //If the element has items
        if (item.items) {
          this.disableForm(item.items);
        }

        //Disable element
        if (item && item.config) {
          item.config.disabled = true;
          item.config.readonly = true;
          item.config.editable = false;
        }
      });
    },
    loadScreen(id) {
      this.config = defaultConfig;
      this.computed = [];
      this.customCSS = null;
      this.watchers = [];
      this.screenTitle = null;

      if (id) {
        const lookup = this.nestedScreenReferences
          ? this.nestedScreenReferences.load(id)
          : this.$dataProvider.getScreen(id);
        lookup
          .then(response => {
            if (!response || this.screen !== id || this._isDestroyed) {
              return;
            }
            this.config = response.data.config;
            this.hideSubmitButtons(this.config);
            this.computed = response.data.computed;
            this.customCSS = response.data.custom_css;
            this.watchers = this.isInScreenBuilder() ? [] : response.data.watchers;
            this.screenTitle = response.data.title;

            if (this.isDisabled) {
              this.disableForm(this.config);
            }

            if (this.ancestorScreens.includes(this.screenTitle)) {
              globalObject.ProcessMaker.alert(`Rendering of nested "${this.screenTitle}" screen was disallowed to prevent loop.`, 'warning');
            } else {
              if (!globalObject['nestedScreens']) {
                globalObject['nestedScreens'] = {};
              }
              globalObject.nestedScreens['id_' + id] = this.config;
              this.$root.$emit('nested-screen-updated');
            }
          });
      }
    },
    errors() {
      const renderer = this.$refs.nestedScreen;
      renderer?.isValid();
      return renderer?.errors;
    },
  },
  watch: {
    screen(screen) {
      this.loadScreen(screen);
    },
  },
  mounted() {
    this.loadScreen(this.screen);
  },
};
</script>

<style lang="scss">
  .prevent-interaction.form-nested-screen::after {
    content: attr(placeholder);
  }
</style>
