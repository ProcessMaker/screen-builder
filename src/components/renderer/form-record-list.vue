<template>
  <div class="data-table overflow-auto">
    <div class="row mb-2 ml-0 mr-0">
      <div class="col">
        <h4>{{ label }}</h4>
      </div>
      <div v-if="styleMode === 'Classic'" class="col text-right">
        <button
          v-if="canEditRecords && !selfReferenced"
          class="btn btn-primary"
          data-cy="add-row"
          @click="showAddForm"
        >
          {{ $t("Add") }}
        </button>
      </div>
    </div>
    <div v-if="!value && !tableData.data">
      {{ $t("This record list is empty or contains no data.") }}
    </div>
    <template v-else>
        <b-table
          ref="vuetable"
          :class="tableClassModern"
          :per-page="perPage"
          :data-manager="dataManager"
          :fields="tableFields"
          :items="tableData.data"
          :sort-compare-options="{ numeric: false }"
          :sort-null-last="true"
          sort-icon-left
          :css="css"
          :empty-text="$t('No Data Available')"
          :current-page="currentPage"
          data-cy="table"
          :tbody-tr-class="rowClass"
        >

          <!-- Slot header for checkbox (Select All) -->
          <template #head(checkbox)="data">
            <b-form-checkbox
              v-model="allRowsSelected"
              :disabled="!canChangeSelection"
              @change="selectAllRows"
              :indeterminate="indeterminate"
              aria-label="Select All"
            />
          </template>

          <template #cell(checkbox)="{ index, item }">
            <b-form-checkbox
              v-model="selectedRows"
              :value="item"
              :disabled="!canChangeSelection"
              @change="onMultipleSelectionChange(index)"
            />
          </template>

          <template #cell(radio)="{ index, item }">
            <b-form-radio
              v-model="selectedRow"
              :value="item"
              :disabled="!canChangeSelection"
              @change="onRadioChange(item, index)"

            />
          </template>

          <template #cell()="{ index, field, item }">

            <template v-if="isFiledownload(field, item)">
              <span href="#" @click="downloadFile(item, field.key, index)">{{
                mustache(field.key, item)
              }}</span>
            </template>
            <template v-else-if="cellImages(field, item).length">
              <img
                v-for="(src, imgIndex) in cellImages(field, item)"
                :key="`${field.key}-${imgIndex}`"
                :src="src"
                class="record-list-image"
              />
            </template>
            <template v-else-if="isWebEntryFile(field, item)">
              {{ formatIfWebEntryFile(field, item) }}
            </template>
            <template v-else>
              {{ formatCellDisplay(field, item) }}
            </template>

          </template>
          <template #cell(__actions)="{ index, item }">
            <div v-if="canEditRecords" class="actions">
              <div
                class="btn-group btn-group-sm"
                role="group"
                aria-label="Actions"
              >
                <button
                :class="{
                    btn: true,
                    'btn-primary': styleMode === 'Classic'
                  }"
                  :title="$t('Edit')"
                  data-cy="edit-row"
                  @click="showEditForm(index, item.row_id)"
                >

                  <i v-if="styleMode === 'Classic'" class="fas fa-edit"></i>
                  <img v-else src="../../assets/pencil-square.svg" alt="edit" />
                </button>

                <button
                  :class="{
                    btn: true,
                    'btn-danger': styleMode === 'Classic'
                  }"
                  :title="$t('Delete')"
                  data-cy="remove-row"
                  popover="manual"
                  @click="styleMode === 'Modern'
                  ? togglePopover(index, $event, item.row_id)
                  : showDeleteConfirmation(index, item.row_id)"
                  ref="deleteButton"
                >
                  <i v-if="styleMode === 'Classic'" class="fas fa-trash-alt" />
                  <img v-else src="../../assets/Shape.svg" alt="delete" />
                </button>
                <div
                  v-show="isPopoverVisible === index"
                  class="popover-content"
                  :style="popoverPosition"
                >
                  <p>Are you sure you want to delete it?</p>
                  <button class="btn btn-light" @click="hidePopover">CANCEL</button>
                  <button class="btn btn-danger" @click="popover_remove()">DELETE</button>
                </div>

              </div>
            </div>
          </template>

        </b-table>
        <div class="d-flex justify-content-between align-items-center">
          <div class="col text-left">
            <b-pagination
              v-if="tableData.total > perPage && (perPage !== 0)"
              v-model="currentPage"
              data-cy="table-pagination"
              :total-rows="tableData.total"
              :per-page="perPage"
              :aria-label="$t('Pagination')"
              aria-controls="vuetable"
              @change="onChangePage"
            />
          </div>
          <div v-if="styleMode === 'Modern'" class="col text-right">
            <button
              v-if="canEditRecords && !selfReferenced"
              class="btn btn-link text-primary class-button-modern"
              data-cy="add-row"
              @click="showAddForm"
            >
              <span class="mr-1">+</span> {{ $t("Add") }}
            </button>
          </div>
        </div>
    </template>

    <b-modal
      v-if="canEditRecords && !selfReferenced"
      ref="addModal"
      :static="true"
      size="lg"
      :ok-title="$t('Ok')"
      :cancel-title="$t('Cancel')"
      :title="$t('Add')"
      header-close-content="&times;"
      data-cy="modal-add"
      @ok="handleOk"
      @hidden="handleHideAddModal"
      @shown="emitShownEvent"
    >
      <vue-form-renderer
        ref="addRenderer"
        :key="Array.isArray(value) ? value.length : 0"
        v-model="addItem"
        :page="0"
        :config="popupConfig"
        :current-page="form"
        :computed="formComputed"
        :watchers="formWatchers"
        :is-mobile="isMobile"
        debug-context="Record List Add"
        :_parent="validationData"
        @update="updateRowDataNamePrefix"
      />
    </b-modal>
    <b-modal
      v-if="canEditRecords && !selfReferenced"
      ref="editModal"
      :static="true"
      size="lg"
      :ok-title="$t('Save')"
      :cancel-title="$t('Cancel')"
      :title="$t('Edit Record')"
      header-close-content="&times;"
      data-cy="modal-edit"
      @ok="edit"
      @hidden="$refs.addRenderer.hasSubmitted(false)"
      @shown="emitShownEvent"
    >
      <vue-form-renderer
        ref="editRenderer"
        :key="editFormVersion"
        v-model="editItem"
        :page="0"
        :config="popupConfig"
        :current-page="form"
        :computed="formComputed"
        :watchers="formWatchers"
        :is-mobile="isMobile"
        debug-context="Record List Edit"
        :_parent="validationData"
        @update="updateRowDataNamePrefix"
      />
    </b-modal>
    <b-modal
      v-if="canEditRecords && !selfReferenced"
      ref="deleteModal"
      size="lg"
      :ok-title="$t('Delete')"
      :cancel-title="$t('Cancel')"
      :title="$t('Delete Record')"
      header-close-content="&times;"
      data-cy="modal-remove"
      @ok="remove"
    >
      <p>{{ $t("Are you sure you want to remove this record?") }}</p>
    </b-modal>
    <b-modal
      v-if="canEditRecords && !selfReferenced"
      ref="infoModal"
      size="sm"
      :ok-title="$t('OK')"
      :title="$t('Information form')"
      header-close-content="&times;"
      ok-only
      data-cy="modal-not-assigned"
      @ok="hideInformation"
    >
      <p>{{ $t("The form to be displayed is not assigned.") }}</p>
    </b-modal>

    <div v-if="canEditRecords && selfReferenced" class="alert alert-danger">
      {{
        $t(
          "The Record List control is not allowed to reference other controls on its own page to add or edit records. Specify a secondary page with controls to enter records."
        )
      }}
    </div>
  </div>
</template>

<script>
import _ from "lodash";
import { dateUtils } from "@processmaker/vue-form-elements";
import VueFormRenderer from "@/components/vue-form-renderer.vue";
import mustacheEvaluation from "../../mixins/mustacheEvaluation";
import MustacheHelper from "../inspector/mustache-helper.vue";
import Mustache from "mustache";
import { normalizeCollectionFieldPath } from "../../collectionFieldUtils";
import {
  buildRadioSelectionValue,
  findRadioSelectionMatch,
  getCollectionRowKey,
  remapCollectionRowData
} from "./form-record-list-selection";
import { collectDataImages } from "./form-record-list-images";

const jsonOptionsActionsColumn = {
  key: "__actions",
  label: "Actions",
  thClass: "text-right",
  tdClass: "text-right"
};

export default {
  components: {
    VueFormRenderer,
    MustacheHelper
  },
  mixins: [mustacheEvaluation],
  inject: {
    formReadOnlyState: {
      default: () => ({ value: false })
    }
  },
  props: [
    "name",
    "label",
    "fields",
    "value",
    "editable",
    "disabled",
    "readonly",
    "config",
    "_config",
    "form",
    "validationData",
    "formConfig",
    "formComputed",
    "formWatchers",
    "_perPage",
    "source",
    "paginationOption",
    "designerMode",
    "bgcolormodern",
    "isMobile"
  ],
  data() {
    return {
      editFormVersion: 0,
      single: "",
      plural: "",
      addItem: {},
      editItem: {},
      editIndex: null,
      currentPage: 1,
      paginatorPage: 1,
      perPageSelectEnabled: false,
      perPage: 5,
      lastPage: 1,
      css: {
        tableClass:
          "table table-hover table-responsive text-break mb-0 d-table",
        loadingClass: "loading",
        detailRowClass: "vuetable-detail-row",
        handleIcon: "grey sidebar icon",
        sortableIcon: "fas fa-sort",
        ascendingIcon: "fas fa-sort-up",
        descendingIcon: "fas fa-sort-down",
        ascendingClass: "ascending",
        descendingClass: "descending",
        renderIcon(classes) {
          return `<i class="${classes.join(" ")}"></i>`;
        }
      },
      initFormValues: {},
      currentRowIndex: null,
      collectionData: {},
      selectedRow: null,
      selectedRows: [],
      selectedIndex: null,
      rows: [],
      selectAll: false,
      styleMode: "Classic",
      isPopoverVisible: null,
      popoverPosition: { top: '0px', left: '0px' }
    };
  },
  computed: {
    canEditRecords() {
      if (this.isFormReadOnlyContext()) {
        return false;
      }
      const cfg = this.config || this._config;
      if (
        this.disabled
        || this.readonly
        || (cfg && (cfg.disabled || cfg.readonly || cfg.editable === false))
      ) {
        return false;
      }
      return Boolean(this.editable);
    },
    // Collection radio/checkbox selection must stay active in Screen Builder
    // preview and active tasks. Block only in Tasks Preview Pane for
    // CLOSED/COMPLETED (formReadOnlyState / forceFormReadOnly).
    canChangeSelection() {
      return !this.isFormReadOnlyContext();
    },
    tableClassModern() {
      if (this.styleMode === 'Modern') {
        switch (this.bgcolormodern) {
          case 'alert alert-primary':
            return 'record-list-table-primary';
          case 'alert alert-success':
            return 'record-list-table-success';
          case 'alert alert-warning':
            return 'record-list-table-warning';
          case 'alert alert-secondary':
            return 'record-list-table-secondary';
          default:
            return 'record-list-table-secondary';
        }
      }
      return '';
    },
    indeterminate() {
      return this.selectedRows.length > 0 && this.selectedRows.length < this.tableData.data.length;
    },
    popupConfig() {
      const config = [];
      config[this.form] = this.formConfig[this.form];
      return config;
    },
    debug() {
      return {
        perPageSelectEnabled: this.perPageSelectEnabled,
        perPageSelectEnabled2:
          this.$refs.pagination && this.$refs.pagination.perPageSelectEnabled
      };
    },
    parentObj() {
      let parent = this.$parent;
      while ("transientData" in parent.$props) {
        parent = parent.$parent;
      }
      return parent;
    },
    dataManager() {
      if (this.$refs.vuetable) {
        const pagination = this.$refs.vuetable.makePagination(
          this.value.length
        );
        return {
          pagination,
          data: this.value.slice(pagination.from - 1, pagination.to)
        };
      }
      // eslint-disable-next-line no-console
      console.log("refs vuetable not exists");
    },
    tableData() {
      const value = Array.isArray(this.collectionData) && this.collectionData.length
        ? this.collectionData
        : (Array.isArray(this.value) ? this.value : []);

      const from = this.paginatorPage - 1;
      // eslint-disable-next-line vue/no-side-effects-in-computed-properties
      this.lastPage = Math.ceil(value.length / this.perPage);

      const data = {
        total: value.length,
        per_page: this.perPage,
        current_page: this.paginatorPage,
        last_page: this.lastPage,
        next_page_url: null,
        prev_page_url: null,
        from,
        to: value.length,
        data: value,
        lastSortConfig: false
      };

      //Enable Checkbox selected when process finishes
      if (Array.isArray(this.value) && this.value.length > 0) {
        if(this.rows.length === 0) {
          this.value.forEach(item => {
              if (item.hasOwnProperty('selectedRowsIndex')) {
                  this.selectedRows.push(data.data[item.selectedRowsIndex]);
              }
          });
        }
      }
      return data;
    },
    // The fields used for our vue table
    tableFields() {
      const fields = this.getTableFieldsFromDataSource().filter(
        (field) => field.key !== "__actions"
      );

      if (this.canEditRecords && !this.selfReferenced) {
        fields.push(jsonOptionsActionsColumn);
      }

      // Selection controls stay visible so the chosen record remains obvious;
      // they are disabled when the form is read-only (closed/completed preview).
      if (this.source?.sourceOptions === "Collection") {
        if (['single-field', 'single-record'].includes(this.source?.dataSelectionOptions)) {
          fields.unshift({
            key: 'radio',
            label: '',
            sortable: false,
          });
        }

        if (this.source?.dataSelectionOptions === 'multiple-records') {
          fields.unshift({
            key: 'checkbox',
            label: '',
            sortable: false
          });
        }
      }

      return fields;
    },
    // Determines if the form used for add/edit is self referencing. If so, we should not show it
    selfReferenced() {
      return this.form && this.form === this.$parent.currentPage;
    }
  },
  watch: {
    "tableData.total": {
      deep: true,
      handler(total) {
        const totalPages = Math.ceil(total / this.perPage);
        this.currentPage =
          this.currentPage > totalPages ? totalPages : this.currentPage;
        this.currentPage = this.currentPage == 0 ? 1 : this.currentPage;
      }
    },
    // Restore radio selection when the value prop is set after collection data is already loaded
    value: {
      immediate: true,
      handler() {
        if (Array.isArray(this.collectionData) && this.collectionData.length) {
          this.restoreRadioSelection(this.collectionData);
        }
      }
    },
    // Watch for changes in validationData to handle any Mustache variable changes
    validationData: {
      handler() {
        if (this.source?.sourceOptions === "Collection") {
          const pmql = this.getCollectionPmql();
          if (pmql) {
            this.onCollectionChange(
              this.source?.collectionFields?.collectionId,
              pmql
            );
          }
        }
      },
      deep: true,
      immediate: false
    }
  },
  mounted() {
    if (this._perPage) {
      this.perPage = this._perPage;
    }
    this.updateRowDataNamePrefix = _.debounce(
      this.updateRowDataNamePrefix,
      100
    );

    if (this.paginationOption != null) {
      this.perPage = this.paginationOption;
    }

    if(this.source?.sourceOptions === "Collection") {
      this.onCollectionChange(
        this.source?.collectionFields?.collectionId,
        this.getCollectionPmql()
      );
    }

    this.setStyleMode(this.designerMode?.designerOptions);
    this.$root.$emit("record-list-option", this.source?.sourceOptions);
  },
  methods: {
    isFormReadOnlyContext() {
      if (this.formReadOnlyState && this.formReadOnlyState.value) {
        return true;
      }
      let parent = this.$parent;
      let depth = 0;
      while (parent && depth < 30) {
        if (parent.formReadOnlyState && parent.formReadOnlyState.value) {
          return true;
        }
        if (parent.forceFormReadOnly || parent.isFormReadOnly) {
          return true;
        }
        parent = parent.$parent;
        depth += 1;
      }
      return false;
    },
    togglePopover(index, event, rowId) {
      if (!this.canEditRecords) {
        return;
      }
      this.deleteIndex = _.find(this.tableData.data, { row_id: rowId });
      this.isPopoverVisible = this.isPopoverVisible === index ? null : index;
      if (this.isPopoverVisible !== null) {
        const buttonEl = event.target.closest("button") || event.target;
        const rect = buttonEl.getBoundingClientRect();
        const popoverWidth = 285;
        const estimatedPopoverHeight = 130;
        const viewportMargin = 8;

        // Default: anchor below the button, aligned to its left edge
        let top = rect.bottom + viewportMargin;
        let left = rect.left;

        // Flip above the button if there isn't enough room below
        if (
          top + estimatedPopoverHeight >
          window.innerHeight - viewportMargin
        ) {
          top = Math.max(
            viewportMargin,
            rect.top - estimatedPopoverHeight - viewportMargin
          );
        }

        // Clamp horizontally so the popover never overflows the viewport
        const maxLeft = window.innerWidth - popoverWidth - viewportMargin;
        left = Math.max(viewportMargin, Math.min(left, maxLeft));

        this.popoverPosition = {
          top: `${top}px`,
          left: `${left}px`
        };
      }
    },
    hidePopover() {
      this.isPopoverVisible = null;
    },
    popover_remove() {
      this.remove();
      this.hidePopover();
    },
    rowClass(item) {
      return this.isRowSelected(item) ? 'sel-row' : '';
    },
    isRowSelected(item) {
      return this.selectedRows.includes(item) || this.selectedRow === item;
    },
    setStyleMode(value) {
      this.styleMode = value ? value : "Classic";
    },
    selectAllRows() {
      if (!this.canChangeSelection) {
        return;
      }
      if (this.allRowsSelected) {
        const updatedRows = this.tableData.data.map((item, index) => {
          return {
            ...item,
            selectedRowsIndex: index
          };
        });

        this.selectedRows = updatedRows;
        this.collectionData = updatedRows;
        this.onMultipleSelectionChange();
      } else {
        this.selectedRows = [];
        this.onMultipleSelectionChange();
      }
    },
    componentOutput(data) {
      // Avoid emitting undefined, which would leave the bound variable as null
      // and lose the selection when submitting to the next task.
      if (typeof data === "undefined") {
        return;
      }
      this.$emit("input", data);
      // Also write directly to validationData (screen vdata). Submit reads vdata, and
      // v-model/@input listener order can drop object selections before they sync.
      this.persistValueToFormData(data);
    },
    persistValueToFormData(data) {
      if (
        !this.name ||
        !this.validationData ||
        typeof this.validationData !== "object"
      ) {
        return;
      }
      if (String(this.name).includes(".")) {
        _.set(this.validationData, this.name, data);
        const rootKey = String(this.name).split(".")[0];
        this.$set(this.validationData, rootKey, this.validationData[rootKey]);
        return;
      }
      this.$set(this.validationData, this.name, data);
    },
    getCollectionPmql() {
      // PMQL can live on source.pmql and/or source.collectionFields.pmql depending
      // on how the inspector synced the config; prefer the nested copy when present.
      const nestedPmql = this.source?.collectionFields?.pmql;
      if (typeof nestedPmql === "string") {
        return nestedPmql;
      }
      return this.source?.pmql || "";
    },
    onRadioChange(selectedItem, pageRelativeIndex) {
      if (!this.canChangeSelection) {
        return;
      }
      // b-table cell slot `index` is page-relative; convert once here.
      this.componentOutput(
        buildRadioSelectionValue(
          selectedItem,
          pageRelativeIndex,
          this.currentPage,
          this.perPage,
          this.source,
          this.fields
        )
      );
    },
    onMultipleSelectionChange(selIndex) {
      if (!this.canChangeSelection) {
        return;
      }
      this.collectionData.forEach((item, index) => {
          this.selectedRows.forEach((selectedItem) => {
              // Compares both objects all keys and values
              if (this.areObjectsEqual(selectedItem, item)) {
                  // Adds`selectedRowIndex` with index iteration
                  selectedItem.selectedRowsIndex = index;
              }
          });
      });
      this.componentOutput(this.selectedRows);
      this.rows.push(selIndex);
    },
    areObjectsEqual(obj1, obj2) {
        const keys1 = Object.keys(obj1);
        const keys2 = Object.keys(obj2);

        if (keys1.length !== keys2.length) return false;

        return keys1.every(key => obj1[key] === obj2[key]);
    },
    onCollectionChange(collectionId, pmql) {
      // If there is no PMQL, get all records
      if (!pmql || pmql.trim() === "") {
        this.fetchAllRecords(collectionId);
        return;
      }

      // Process Mustache variables in PMQL
      const processedPmql = this.processMustacheInPmql(pmql);

      // If processing failed or resulted in invalid PMQL, return
      if (!processedPmql) {
        return;
      }

      // Fetch records with processed PMQL
      this.fetchRecordsWithPmql(collectionId, processedPmql);
    },

    /**
     * Process Mustache variables in PMQL string
     * @param {string} pmql - The PMQL string to process
     * @returns {string|null} - Processed PMQL or null if invalid
     */
    processMustacheInPmql(pmql) {
      if (!pmql || !pmql.includes("{{")) {
        return pmql;
      }

      try {
        // Get data from validationData
        const data = this.validationData || {};

        // First, process all Mustache variables (both quoted and unquoted)
        let processedPmql = Mustache.render(pmql, data);

        // Check if the processed PMQL has empty values
        if (this.hasEmptyValues(processedPmql)) {
          this.collectionData = [];
          return null;
        }

        // Add quotes around string values in PMQL if they don't have them
        // This regex now properly handles values with spaces by looking for the end of the comparison
        processedPmql = processedPmql.replace(
          /= ([^"'\s][^"']*[^"'\s]|[^"'\s]+)(?=\s|$)/g,
          '= "$1"'
        );

        return processedPmql;
      } catch (error) {
        this.collectionData = [];
        return null;
      }
    },

    /**
     * Check if processed PMQL contains empty values
     * @param {string} processedPmql - The processed PMQL string
     * @returns {boolean} - True if contains empty values
     */
    hasEmptyValues(processedPmql) {
      const emptyValues = ['= ""', '= " "', "= null", "= undefined"];
      return emptyValues.some(value => processedPmql.includes(value));
    },

    /**
     * Validate if processed PMQL is valid for API call
     * @param {string} processedPmql - The processed PMQL string
     * @returns {boolean} - True if valid
     */
    isValidPmql(processedPmql) {
      return processedPmql &&
             processedPmql.trim() !== "" &&
             !processedPmql.includes("{{");
    },

    /**
     * Fetch all records from collection without PMQL filter
     * @param {number} collectionId - The collection ID
     */
    fetchAllRecords(collectionId) {
      this.$dataProvider
        .getCollectionRecordsList(collectionId, {})
        .then((response) => {
          const rowsCollection = response.data;
          this.changeCollectionColumns(rowsCollection, this.fields);
        })
        .catch(() => {
          this.collectionData = [];
        });
    },

    /**
     * Fetch records from collection with PMQL filter
     * @param {number} collectionId - The collection ID
     * @param {string} processedPmql - The processed PMQL string
     */
    fetchRecordsWithPmql(collectionId, processedPmql) {
      // Final validation before making API call
      if (!this.isValidPmql(processedPmql)) {
        this.collectionData = [];
        return;
      }

      const param = { params: { pmql: processedPmql } };

      this.$dataProvider
        .getCollectionRecordsList(collectionId, param)
        .then((response) => {
          const rowsCollection = response.data;
          this.changeCollectionColumns(rowsCollection, this.fields);
        })
        .catch(() => {
          this.collectionData = [];
        });
    },
    changeCollectionColumns(collectionFieldsColumns, columnsSelected) {
      const optionsList = columnsSelected?.optionsList || [];
      const singleField = this.source?.singleField;

      const mappedColumns = collectionFieldsColumns.map((column) => ({
        ...column,
        data: remapCollectionRowData(column.data, optionsList, singleField)
      }));

      this.setCollectionIntoList(mappedColumns);
    },
    setCollectionIntoList(arrayCollection) {
      const result = [];
      arrayCollection.forEach((row) => {
        if (row.hasOwnProperty('data')) {
          const dataObject = row.data;
          const extracted = {};

          for (const [key, value] of Object.entries(dataObject)) {
            extracted[key] = value;
          }

          result.push(extracted);
        }
      });
      //sets Collection result(columns and rows) into this.collectionData
      this.collectionData = result;
      this.reapplyCollectionSelections(result);
      this.restoreRadioSelection(result);
    },
    // Keep selected rows in sync after collection refreshes triggered by PMQL filters.
    reapplyCollectionSelections(newCollection) {
      if (!this.shouldPersistCollectionSelection()) {
        return;
      }

      if (!Array.isArray(this.selectedRows) || this.selectedRows.length === 0) {
        return;
      }

      const keyCounts = this.selectedRows.reduce((accumulator, item) => {
        const key = this.getCollectionRowKey(item);
        if (!key) {
          return accumulator;
        }
        const occurrences = accumulator.get(key) || 0;
        accumulator.set(key, occurrences + 1);
        return accumulator;
      }, new Map());

      if (keyCounts.size === 0) {
        this.selectedRows = [];
        return;
      }

      const updatedSelection = [];

      newCollection.forEach((row, index) => {
        const rowKey = this.getCollectionRowKey(row);
        const occurrences = keyCounts.get(rowKey);
        if (!occurrences) {
          return;
        }

        // eslint-disable-next-line no-param-reassign
        row.selectedRowsIndex = index;
        updatedSelection.push(row);

        if (occurrences === 1) {
          keyCounts.delete(rowKey);
        } else {
          keyCounts.set(rowKey, occurrences - 1);
        }
      });

      this.selectedRows = updatedSelection;
    },
    // Restore selectedRow after collection data (re)loads or when value prop changes.
    // Mirrors reapplyCollectionSelections for the single-record (radio) case.
    restoreRadioSelection(rows) {
      const match = findRadioSelectionMatch(
        this.value,
        rows,
        this.source,
        this.fields
      );
      if (match) {
        this.selectedRow = match;
      }
    },
    shouldPersistCollectionSelection() {
      const pmql = this.getCollectionPmql();
      return (
        this.source?.sourceOptions === "Collection" &&
        this.source?.dataSelectionOptions === "multiple-records" &&
        typeof pmql === "string" &&
        pmql.trim().length > 0
      );
    },
    getCollectionRowKey(item) {
      return getCollectionRowKey(item);
    },
    updateRowDataNamePrefix() {
      this.setUploadDataNamePrefix(this.currentRowIndex);
    },
    emitShownEvent() {
      window.ProcessMaker.EventBus.$emit("modal-shown");
    },
    formatIfDate(string) {
      return dateUtils.formatIfDate(string);
    },
    /**
     * data:image strings and nested loop values that embed them.
     * Used so Record List columns do not print raw base64/JSON.
     */
    cellImages(field, item) {
      return collectDataImages(_.get(item, field.key));
    },
    formatCellDisplay(field, item) {
      const content = this.mustache(field.key, item);
      if (content !== null && typeof content === "object") {
        return "";
      }
      return this.formatIfDate(content);
    },
    isWebEntryFile(field, item) {
      const content = _.get(item, field.key);
      const regex = /^webentry_.*:*$/;
      let checkWebEntryValue = content;

      if (Array.isArray(content)) {
        checkWebEntryValue = content[0].file;
      }

      return regex.test(checkWebEntryValue);
    },
    formatIfWebEntryFile(field, item) {
      const requestFiles = _.get(window, "PM4ConfigOverrides.requestFiles", {});
      const fileInfo = requestFiles[`${field.key}.${item.row_id}`];

      return fileInfo.map((file) => file.file_name).join(", ");
    },
    isFiledownload(field) {
      return field.key === "__filedownload";
    },
    setUploadDataNamePrefix(index = null) {
      this.currentRowIndex = index;
      let rowId = null;
      if (index !== null && this.editItem) {
        rowId = this.editItem.row_id;
      } else if (this.addItem) {
        rowId = this.addItem.row_id;
      }
      this.$root.$emit("set-upload-data-name", this, index, rowId);
    },
    getTableFieldsFromDataSource() {
      const { jsonData, key, value, dataName } = this.fields;

      let convertToVuetableFormat = {};
      if (this.source?.sourceOptions === "Collection") {
        convertToVuetableFormat = (option) => {
          const keyValue = normalizeCollectionFieldPath(option[key || "key"]);
          return {
            key: keyValue,
            sortable: true,
            label: option.label || keyValue,
            tdClass: "table-column"
          };
        };
      } else {
        convertToVuetableFormat = (option) => {
          return {
            key: option[key || "value"],
            sortable: true,
            label: option.label || option[value || "content"],
            tdClass: "table-column"
          };
        };
      }

      return this.getValidFieldData(jsonData, dataName).map(
        convertToVuetableFormat
      );
    },
    getValidFieldData(jsonData, dataName) {
      let validationData = this.validationData[dataName];

      if (jsonData) {
        try {
          validationData = JSON.parse(jsonData);
        } catch (error) {
          validationData = [];
        }
      }

      return Array.isArray(validationData) ? validationData : [];
    },
    hideInformation() {
      this.$refs.infoModal.hide();
    },
    onPaginationData(paginationData) {
      this.$refs.pagination.setPaginationData(paginationData);
    },
    onChangePerPage(perPage) {
      this.perPage = parseInt(perPage);
    },
    onChangePage(page) {
      if (page == "next") {
        this.paginatorPage += 1;
      } else if (page == "prev") {
        this.paginatorPage -= 1;
      } else {
        this.paginatorPage = page;
      }
      if (this.paginatorPage <= 0) {
        this.paginatorPage = 1;
      }
      if (this.paginatorPage > this.lastPage) {
        this.paginatorPage = this.lastPage;
      }
    },
    showEditForm(index, rowId) {
      if (!this.canEditRecords) {
        return;
      }
      const pageIndex = (this.currentPage - 1) * this.perPage + index;
      // Reset edit to be a copy of our data model item
      this.editItem = JSON.parse(
        JSON.stringify(_.find(this.tableData.data, { row_id: rowId }))
      );
      this.editIndex = pageIndex;
      // rebuild the edit screen to avoid
      this.editFormVersion++;
      this.$nextTick(() => {
        this.setUploadDataNamePrefix(pageIndex);
        this.$refs.editModal.show();
      });
    },
    edit(event) {
      this.$refs.addRenderer.hasSubmitted(true);
      if (
        this.$refs.editRenderer.$refs.renderer.$refs.component.$v.vdata.$invalid
      ) {
        event.preventDefault();
        return;
      }

      // Edit the item in our model and emit change
      const data = this.tableData.data
        ? JSON.parse(JSON.stringify(this.tableData.data))
        : [];
      const index = _.findIndex(data, { row_id: this.editItem.row_id });
      data[index] = JSON.parse(JSON.stringify(this.editItem));

      // Remove the parent object
      delete data[index]._parent;

      // Emit the newly updated data model
      this.$emit("input", data);
    },
    showAddForm() {
      if (!this.canEditRecords) {
        return;
      }
      const uniqueId =
        Math.random().toString(36).substring(2) + Date.now().toString(36);
      this.$set(this.addItem, "row_id", uniqueId);
      this.setUploadDataNamePrefix();
      if (!this.form) {
        this.$refs.infoModal.show();
        return;
      }
      // Open form
      this.$refs.addModal.show();

      // eslint-disable-next-line no-unused-vars
      const { _parent, ...result } = this.addItem;
      this.initFormValues = _.cloneDeep(result);
    },
    handleHideAddModal() {
      this.addItem = this.initFormValues;
      window.ProcessMaker.EventBus.$emit("record-list-add-modal-hidden");
      this.$refs.addRenderer.hasSubmitted(false);
    },
    async handleOk(bvModalEvt) {
      this.$refs.addRenderer.hasSubmitted(true);
      bvModalEvt.preventDefault();

      if (
        this.$refs.addRenderer.$refs.renderer.$refs.component.$v.vdata.$invalid
      ) {
        return;
      }

      // Add the item to our model and emit change
      // @todo Also check that value is an array type, if not, reset it to an array
      const data = this.value ? JSON.parse(JSON.stringify(this.value)) : [];
      const item = JSON.parse(
        JSON.stringify({ ...this.addItem, _parent: undefined })
      );
      delete item._parent;
      data[data.length] = item;

      // Emit the newly updated data model
      this.$emit("input", data);

      // Reset our add item
      this.addItem = {};

      this.$nextTick(() => {
        this.$refs.addModal.hide();
      });
    },
    showDeleteConfirmation(index, rowId) {
      if (!this.canEditRecords) {
        return;
      }
      this.deleteIndex = _.find(this.tableData.data, { row_id: rowId });
      this.$refs.deleteModal.show();
    },
    downloadFile(rowData, rowField, rowIndex) {
      const requestId = this.$root.task.request_data._request.id;
      const name = `${this.name}.${rowIndex}.${rowField}`;

      window.ProcessMaker.apiClient
        .get(`requests/${requestId}/files?name=${name}`)
        .then((response) => {
          const respData = response.data;
          if (respData && respData.data && respData.data.length) {
            const file = respData.data[0];
            this.downloadRecordListFile(file, requestId);
          }
        });
    },
    downloadRecordListFile(file, requestId) {
      window.ProcessMaker.apiClient({
        baseURL: "/",
        url: `/request/${requestId}/files/${file.id}`,
        method: "GET",
        responseType: "blob" // important
      }).then((response) => {
        // axios needs to be told to open the file
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", file.file_name);
        document.body.appendChild(link);
        link.click();
      });
    },
    remove() {
      if (!this.canEditRecords) {
        return;
      }
      // Add the item to our model and emit change
      // @todo Also check that value is an array type, if not, reset it to an array
      const data = this.tableData.data
        ? JSON.parse(JSON.stringify(this.tableData.data))
        : [];
      const recordData = this.deleteIndex;
      // Remove item from data array
      _.remove(data, {
        row_id: this.deleteIndex.row_id
      });
      // Emit the newly updated data model
      this.$emit("input", data);
      this.$root.$emit("removed-record", this, recordData);
    },
  }
};
</script>

<style lang="scss">
@import '../sortable/tableStyles.scss';
.popover-content {
  background-color: white;
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 5px;
  position: fixed;
  z-index: 1000;
  width: 285px;
  max-width: calc(100vw - 16px);
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}
.popover-content p {
  margin: 0 0 10px;
}
.popover-content .btn-light {
  margin-right: 5px;
}
.sel-row {
  background-color: #eaf2ff;
}
.class-button-modern {
  font-size: 14px;
  font-weight: bold;
  text-decoration: none;
}

.record-list-table-base {
  border-collapse: separate;
  border-spacing: 0;

  thead th {
    border-top: 1px solid;
    border-bottom: 1px solid;
    &:first-child {
      border-top-left-radius: 10px;
      border-left: 1px solid;
    }
    &:last-child {
      border-top-right-radius: 10px;
      border-right: 1px solid;
    }
  }

  tbody tr {
    td {
      border-bottom: 1px solid;
    }

    td:first-child {
      border-left: 1px solid;
    }

    td:last-child {
      border-right: 1px solid;
    }

    &:last-child {
      td:first-child {
        border-bottom-left-radius: 10px;
      }
      td:last-child {
        border-bottom-right-radius: 10px;
      }
    }
  }

  th:not(:first-child):not(:last-child),
  td:not(:first-child):not(:last-child) {
    border-left: none;
    border-right: none;
  }
}

.record-list-table-primary {
  @include record-list-table($primary-bg-color, $primary-border-color);
}

.record-list-table-success {
  @include record-list-table($success-bg-color, $success-border-color);
}

.record-list-table-warning {
  @include record-list-table($warning-bg-color, $warning-border-color);
}

.record-list-table-secondary {
  @include record-list-table($secondary-bg-color, $secondary-border-color);
}

.record-list-image {
  display: block;
  max-width: 100%;
  max-height: 80px;
  margin: 2px 0;
}

</style>
