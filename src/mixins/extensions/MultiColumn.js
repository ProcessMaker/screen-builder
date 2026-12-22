export default {
  methods: {
    loadMultiColumnProperties({ properties, element }) {
      properties.class = this.elementCssClass(element);
      properties.ref = 'container';
      properties.selected = 'selected';
      //properties['v-model'] = "element.items";
      //@submit="submit"
      properties[':config'] = JSON.stringify(element.config);
      //:ancestor-screens="ancestorScreens"
      properties.name = element.config && element.config.name !== undefined ? element.config.name : null;
      //@pageNavigate="pageNavigate"
      //v-bind="element.config"
      //:is="element.component"
      // Avoid "&&" (innerHTML escapes &) and walk past Vue 3 wrappers.
      properties[':form-config'] =
        "((p)=>{while(p){if(p.definition&&p.definition.config)return p.definition.config;p=p.$parent;}return null;})($parent)";
      //:mode="mode"
    },
    loadMultiColumnItems({ element, node, screen, definition, formIndex }) {
      element.items.forEach((col, index) => {
        const column = this.createComponent('div', {
          class: `col-sm-${element.config.options[index].content}`,
        });
        this.loadItems(col, column, screen, definition, formIndex);
        node.appendChild(column);
      });
    },
  },
  mounted() {
    this.extensions.push({
      onloadproperties(params) {
        if (params.element.container && params.componentName === 'FormMultiColumn') {
          this.loadMultiColumnProperties(params);
        }
      },
      onloaditems(params) {
        if (params.element.container && params.componentName === 'FormMultiColumn') {
          this.loadMultiColumnItems(params);
        }
      },
    });
    this.alias['FormMultiColumn'] = 'NewFormMultiColumn';
    this.alias['MultiColumn'] = 'NewFormMultiColumn';
  },
};
