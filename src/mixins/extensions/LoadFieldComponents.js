/* eslint-disable no-param-reassign */
const RESPONSIVE_COMPONENTS = new Set([
  "FormLoop",
  "FormRecordList",
  "FormNestedScreen",
  "FormCollectionRecordControl",
  "FormCollectionViewControl"
]);

export default {
  data() {
    return {
      popups: []
    };
  },
  methods: {
    addResponsiveProperties(properties, componentName) {
      if (RESPONSIVE_COMPONENTS.has(componentName)) {
        properties[":is-mobile"] = "isMobile";
      }
    },
    searchForRecordList(items) {
      items.forEach((item) => {
        if (item instanceof Array) {
          this.searchForRecordList(item);
        }
        if (item.items) {
          this.searchForRecordList(item.items);
        }
        if (item.component === "FormRecordList") {
          this.popups.push(parseInt(item.config.form));
        }
      });
    },
    loadFormPopups({ definition }) {
      this.popups = [];
      definition.config.forEach((page) => {
        if (page && page.items) {
          this.searchForRecordList(page.items);
        }
      });
    },
    bindFieldVariable(properties, element, componentName) {
      if (componentName === "FormImage") {
        this.registerVariable(element.config.variableName, element);
        delete properties.image;
        properties[":image"] = this.byRef(element.config.image);
        return;
      }
      if (!this.validVariableName(element.config.name)) {
        return;
      }
      this.registerVariable(element.config.name, element);
      // v-model are not assigned directly to the field name, to prevent invalid references like:
      // `person.content` when `person`=null
      const safeDotName = this.safeDotName(element.config.name);
      properties["v-model"] = safeDotName;
      // Debounce input from FormTextArea and FormInput.
      // Pass $event on @input so vdata is updated with the emitted value even
      // if this handler runs before the v-model assignment (listener order race).
      // Keep @change without $event: change payloads are not always the field value.
      if (componentName === "FormTextArea" || componentName === "FormInput") {
        properties[
          "@input"
        ] = `updateScreenData('${safeDotName}', '${element.config.name}', $event)`;
        properties[
          "@change"
        ] = `updateScreenDataNow('${safeDotName}', '${element.config.name}')`;
      } else {
        properties[
          "@input"
        ] = `updateScreenDataNow('${safeDotName}', '${element.config.name}', true, $event)`;
        properties[
          "@change"
        ] = `updateScreenDataNow('${safeDotName}', '${element.config.name}')`;
      }
      // Process the FormSelectList@reset event
      properties[
        "@reset"
      ] = `resetValue('${safeDotName}', '${element.config.name}')`;
    },
    loadFieldProperties({
      properties,
      element,
      componentName,
      definition,
      formIndex
    }) {
      properties.class = this.elementCssClass(element);
      properties[":validation-data"] = "getValidationData()";

      // verify if component is defined in popup
      if (!this.popups.includes(formIndex)) {
        this.bindFieldVariable(properties, element, componentName);
      }
      // Do not replace mustache in RichText control, it is replaced by the control
      if (
        componentName === "FormHtmlViewer" ||
        componentName === "FormHtmlEditorStatic"
      ) {
        delete properties.content;
        properties[":content"] = this.byRef(element.config.content);
      }
      if (componentName === "FormNestedScreen") {
        properties[":_parent"] = "_parent";
      }
      this.addResponsiveProperties(properties, componentName);
      // Add cypress testing tags
      if (element.config.name) {
        properties["data-cy"] = `screen-field-${element.config.name}`;
      }
      // Avoid "&&" — innerHTML escapes & to &amp; and breaks the expression.
      // Also walk past Vue 3 wrappers (e.g. BContainer) to find ancestorScreens.
      properties[":ancestor-screens"] =
        "((p)=>{while(p){if(p.ancestorScreens)return p.ancestorScreens;p=p.$parent;}return null;})($parent)";
      properties.name =
        element.config.name !== undefined ? element.config.name : null;
      properties.disabled =
        element.config.interactive || element.config.disabled;
      properties[":form-config"] = this.byRef(
        this.configRef || definition.config
      );
      properties[":form-computed"] = JSON.stringify(definition.computed);
      properties[":form-watchers"] = JSON.stringify(definition.watchers);
      // Check if control is assigned to a calculated property
      const isCalcProp = this.isComputedVariable(
        element.config.name,
        definition
      );
      properties[":readonly"] = isCalcProp || element.config.readonly;
      properties[":disabled"] = isCalcProp || element.config.disabled;
      // Record List must read editability from the live config object so
      // disableForm() mutations (completed/closed preview) take effect.
      if (componentName === "FormRecordList") {
        const configRef = this.byRef(element.config);
        delete properties.editable;
        // Avoid "&&" in attribute expressions: owner.innerHTML escapes & to &amp;.
        properties[":editable"] =
          `(${configRef}.editable)?!(${configRef}.disabled||${configRef}.readonly):false`;
      }
      // Events
      properties["@submit"] = "submitForm";
      // Add handler event if Button
      if (componentName === "FormButton") {
        properties[":handler"] = this.byRef(element.config.handler);
        const handlerSecurity =
          element.config.handlerSecurityEnabled === undefined
            ? true
            : element.config.handlerSecurityEnabled;
        properties[":handler-security-enabled"] = this.byRef(handlerSecurity);
      }
    }
  },
  mounted() {
    this.extensions.push({
      onloadproperties(params) {
        if (!params.element.container) {
          this.loadFormPopups(params);
          this.loadFieldProperties(params);
        }
        params.properties[":config"] = this.byRef(params.element.config);
        params.properties[":transientData"] = "vdata";
      }
    });
  }
};
