<template>
  <div v-if="showSelector">
    <label class="typo__label">{{ label }}</label>
    <multiselect
      :value="selectedOption"
      :placeholder="placeholder"
      :options="options"
      :multiple="multiple"
      :track-by="trackBy"
      :show-labels="false"
      :searchable="true"
      :internal-search="false"
      label="title"
      @input="change"
      @search-change="loadOptions"
      @open="loadOptions()"
    >
      <template slot="noResult">
        <slot name="noResult">{{ $t("Not found") }}</slot>
      </template>
      <template slot="noOptions">
        <slot name="noOptions">{{ $t("No Data Available") }}</slot>
      </template>
    </multiselect>
    <p v-if="missingNestedScreen" class="alert-danger bg-transparent mt-2 mb-0">
      {{ $t("The linked screen no longer exists. Select another screen or remove this control.") }}
    </p>
    <div v-else-if="value" class="screen-link mt-2">
      <a :href="`/designer/screen-builder/${value}/edit`" target="_blank">
        {{ $t("Open Screen") }}
        <i class="ml-1 fas fa-external-link-alt" />
      </a>
    </div>
  </div>
</template>

<script>
import { get } from "lodash";
import { multiselectApi } from "@/mixins";
import { formTypes } from "@/global-properties";

const globalObject = typeof window === "undefined" ? global : window;

function containsControl(items, control) {
  if (Array.isArray(items)) {
    return items.some((item) => containsControl(item, control));
  }
  return items === control || (Array.isArray(items?.items) && containsControl(items.items, control));
}

export default {
  mixins: [multiselectApi],
  inject: {
    nestedScreenReferences: { default: null },
  },
  props: {
    selectedControl: {
      type: Object,
      default: null
    },
    api: {
      type: String,
      default: "screens"
    },
    builder: {
      type: Object,
      required: true
    },
    screenType: {
      type: String,
      default: formTypes.form
    },
    validateNested: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    isNestedScreenSelector() {
      return this.selectedControl?.component === "FormNestedScreen" && this.api === "screens";
    },
    missingNestedScreen() {
      return this.isNestedScreenSelector && this.nestedScreenReferences?.isMissing(this.value);
    },
    showSelector() {
      return !this.missingNestedScreen || containsControl(this.builder.extendedPages, this.selectedControl);
    }
  },
  mounted() {
    this.$root.$on("remove-nested", (nestedScreenId) => {
      if (this.value === nestedScreenId) {
        this.$emit("input", null);
      }
    });

    let pmql = '(type = "FORM" or type = "DISPLAY")';
    if (this.screenType === formTypes.display) {
      pmql = '(type = "DISPLAY")';
    }
    if (this.builder.screen) {
      pmql += ` and id != ${this.builder.screen.id}`;
    }
    this.pmql = pmql;
    this.fields = "screens.id,title";
  },
  methods: {
    loadSelected(value) {
      if (!this.isNestedScreenSelector || !this.nestedScreenReferences) {
        return multiselectApi.methods.loadSelected.call(this, value);
      }

      return this.nestedScreenReferences.load(value).then((response) => {
        if (response && value === this.value) {
          this.selectedOption = response.data;
        }
      });
    },
    isNavButton(item) {
      return (
        item.config &&
        item.component === "FormButton" &&
        item.config.event === "pageNavigate"
      );
    },
    containsNavbutton(config) {
      config.forEach((item) => {
        // If the element has containers
        if (Array.isArray(item)) {
          this.containsNavbutton(item);
        }

        // If the element has items
        if (item.items) {
          this.containsNavbutton(item.items);
        }

        // hidden buttons
        if (this.isNavButton(item)) {
          this.nav = true;
        }
      });
    },

    change(value) {
      if (value && this.validateNested) {
        // validate if the nested form has navigation buttons
        this.nav = false;
        this.containsNavbutton(value.config);
        if (this.nav) {
          globalObject.ProcessMaker.alert(
            this.$t("The nested form contains navigation buttons"),
            "warning"
          );
          return false;
        }
      }
      const id = this.storeId ? get(value, this.trackBy) : value;
      // Make sure to load latest config from screen and nested screens
      this.$dataProvider.flushScreenCache();
      this.$emit("input", id);
    }
  }
};
</script>
