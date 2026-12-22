import { mapGetters } from "vuex";
import vuelidateCompat from "../vuelidateCompat";
import { javascriptReservedKeywords } from "../../form-control-common-properties";

export default {
  mounted() {
    this.extensions.push({
      onloadproperties({ element, properties }) {
        if (this.validVariableName(element.config.name)) {
          // Remove validation property from control
          delete properties[":validation"];
          delete properties.validation;
          // Add validation class and error message
          if (!this.isValidVariableName(element.config.name)) {
            if (this.getMode() === "preview") {
              console.error("Invalid variable name");
            }
          } else {
            properties[":class"] = `{ 'form-group--error': (showValidationErrors || ${this.fieldValidationShow(element)}) && ${this.checkVariableExists("$v.vdata." + element.config.name)} && $v.vdata.${element.config.name}.$invalid || (showValidationErrors || ${this.fieldValidationShow(element)}) && ${this.checkVariableExists("$v.schema." + element.config.name)} && $v.schema.${element.config.name}.$invalid }`;
            properties[":error"] = `(showValidationErrors || ${this.fieldValidationShow(element)}) && ${this.checkVariableExists("$v.vdata." + element.config.name)} && validationMessage($v.vdata.${element.config.name}) || (showValidationErrors || ${this.fieldValidationShow(element)}) && ${this.checkVariableExists("$v.schema." + element.config.name)} && validationMessage($v.schema.${element.config.name})`;
          }
        }
      },
      onbuild({ screen }) {
        screen.mixins.push(vuelidateCompat);
      }
    });
  },
  methods: {
    ...mapGetters("globalErrorsModule", ["getMode"]),
    isValidVariableName(name) {
      const validVariableNameExp = RegExp("^[A-Za-z][0-9a-zA-Z_$]*$");
      const nameParts = name.split(".");
      let valid = true;
      nameParts.forEach((item) => {
        if (!validVariableNameExp.test(item)) {
          valid = false;
        }
        if (javascriptReservedKeywords.split(",").includes(item)) {
          valid = false;
        }
      });

      return valid;
    },
    checkVariableExists(name) {
      const check = name.split(".").reduce(
        (acc, el) => {
          acc.variable = acc.variable ? `${acc.variable}.${el}` : el;
          acc.str = acc.str ? `${acc.str} && ${acc.variable}` : el;
          return acc;
        },
        { str: "", variable: "" }
      );
      return check.str;
    },
    fieldValidationShow(element) {
      let showError = true;
      if (element.config && element.config.validation) {
        const validationHidden = ["Required", "Required if"];
        if (Array.isArray(element.config.validation)) {
          element.config.validation.forEach((validation) => {
            if (validationHidden.includes(validation.content)) {
              showError = false;
            }
          });
        } else {
          showError = validationHidden.includes(element.config.validation);
        }
      }
      return showError;
    }
  }
};
