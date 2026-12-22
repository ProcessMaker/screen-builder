<template>
  <div class="table-responsive">
    <table class="table" :class="tableClass">
      <thead>
        <tr>
          <th v-for="field in normalizedFields" :key="field.key">
            <slot :name="`head(${field.key})`" :label="field.label">
              {{ field.label }}
            </slot>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, rowIndex) in items" :key="rowIndex">
          <td v-for="field in normalizedFields" :key="field.key">
            <slot
              :name="`cell(${field.key})`"
              :value="item[field.key]"
              :item="item"
              :index="rowIndex"
              :field="field"
            >
              {{ item[field.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="!items || !items.length">
          <td :colspan="normalizedFields.length" class="text-center text-muted">
            <slot name="empty">No data</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "BTable",
  props: {
    items: { type: Array, default: () => [] },
    fields: { type: Array, default: () => [] },
    striped: { type: Boolean, default: false },
    hover: { type: Boolean, default: false },
    small: { type: Boolean, default: false },
    bordered: { type: Boolean, default: false },
    borderless: { type: Boolean, default: false },
    responsive: { type: [Boolean, String], default: false },
    selectable: { type: Boolean, default: false },
    selectMode: { type: String, default: "multi" }
  },
  computed: {
    normalizedFields() {
      return (this.fields || []).map((field) => {
        if (typeof field === "string") {
          return { key: field, label: field };
        }
        return {
          key: field.key,
          label: field.label || field.key,
          ...field
        };
      });
    },
    tableClass() {
      return {
        "table-striped": this.striped,
        "table-hover": this.hover,
        "table-sm": this.small,
        "table-bordered": this.bordered,
        "table-borderless": this.borderless
      };
    }
  }
};
</script>
