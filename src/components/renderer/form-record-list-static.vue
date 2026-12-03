<template>
  <div class="record-list">
    <h4>{{ $t(label) }}</h4>
    <table>
      <thead>
        <tr>
          <th v-for="(field, index) in fields" :key="index">
            {{ field.content }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(val, index) in value" :key="index">
          <td v-for="(field, fieldIndex) in fields" :key="fieldIndex">
            <template v-if="cellImages(field, val).length">
              <img
                v-for="(src, imgIndex) in cellImages(field, val)"
                :key="`${field.value || field.content}-${imgIndex}`"
                :src="src"
                class="record-list-image"
              />
            </template>
            <template v-else>
              {{ formatCellDisplay(field, val) }}
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { formatIfDate as dateUtilsFormatIfDate } from "@processmaker/vue-form-elements";
import mustacheEvaluation from "../../mixins/mustacheEvaluation";
import { collectDataImages } from "./form-record-list-images";

export default {
  name: "FormRecordListStatic",
  components: {},
  mixins: [mustacheEvaluation],
  props: ["label", "fields", "value", "editable", "_config", "form"],
  mounted() {},
  methods: {
    formatIfDate(string) {
      return dateUtilsFormatIfDate(string);
    },
    cellImages(field, item) {
      const key = field.value || field.key;
      return collectDataImages(this.mustache(key, item));
    },
    formatCellDisplay(field, item) {
      const key = field.value || field.key;
      const content = this.mustache(key, item);
      if (content !== null && typeof content === "object") {
        return "";
      }
      return this.formatIfDate(content);
    }
  }
};
</script>

<style scoped>
.record-list-image {
  display: block;
  max-width: 100%;
  max-height: 80px;
  margin: 2px 0;
}
</style>
