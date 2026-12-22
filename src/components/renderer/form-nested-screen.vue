<template>
  <vue-form-renderer
    v-if="!ancestorScreens.includes(screenTitle)"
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
          if (this.validationData) {
            this.validationData[variable] = data[variable];
          }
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
        this.$dataProvider.getScreen(id)
          .then(response => {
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
              window.ProcessMaker.EventBus.$emit('nested-screen-updated');
            }
          });
      }
    },
    errors() {
      this.$refs.nestedScreen.isValid();
      return this.$refs.nestedScreen.errors;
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
