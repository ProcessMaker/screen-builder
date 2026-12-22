<template>
  <div class="column-draggable" :selector="config.customCssSelector">
    <draggable
      style="min-height: 80px"
      :list="items" 
      group="controls"
      @change="onChange"
    >
      <div
        v-for="(element, index) in items"
        :key="index"
        class="control-item"
        :class="{ selected: selected === element, hasError: hasError(element) }"
        @click.stop="inspect(element)"
      >
        <div v-if="element.container" @click.stop="inspect(element)">
          <div
            class="m-2 card border-0"
            :class="{
              'ai-section-card': isAiSection(element) && selected === element
            }"
          >
            <div
              v-if="selected === element"
              class="card-header form-element-header d-flex align-items-center border rounded"
              :class="{ pulse: isAiSection(element) }"
            >
              <i class="fas fa-arrows-alt-v mr-1 text-muted" />
              <i
                v-if="element.config.icon"
                :class="element.config.icon"
                class="mr-2 ml-1"
              />
              {{ element.config.name || $t("Variable Name") }}
              <b-badge
                v-if="isInClipboard(items[index]) && screenType === 'form'"
                data-cy="copied-badge"
                class="m-2 custom-badge"
                pill
              >
                <i class="far fa-check-circle"></i>
                <span class="pl-2">{{ $t('Copied')}}</span>
              </b-badge>
              <div class="ml-auto">
                <clipboard-button
                  v-if="screenType === 'form'"
                  :index="index"
                  :config="element.config"
                  :isInClipboard="isInClipboard(items[index])"
                  :addTitle="$t('Add to clipboard')"
                  :removeTitle="$t('Remove from clipboard')"
                  @addToClipboard="addToClipboard(items[index])"
                  @removeFromClipboard="removeFromClipboard(items[index])"
                />
                <button
                  v-if="isAiSection(element) && aiPreview(element)"
                  class="btn btn-sm btn-primary mr-2"
                  :title="$t('Apply Changes')"
                  @click="applyAiChanges(element)"
                >
                  {{ $t("Apply Changes") }}
                </button>
                <button
                  v-if="!(isAiSection(element) && aiPreview(element))"
                  class="btn btn-sm btn-primary mr-2"
                  :title="$t('Copy Control')"
                  @click="duplicateItem(index)"
                >
                  <i class="fas fa-copy text-light" />
                </button>
                <button
                  class="btn btn-sm btn-danger"
                  :aria-label="$t('Delete')"
                  @click="deleteItem(index)"
                >
                  <i class="far fa-trash-alt text-light" />
                </button>
              </div>
            </div>

            <component
              v-model="element.items"
              :is="element['editor-component']"
              :class="elementCssClass(element)"
              :validation-errors="validationErrors"
              class="mb-3 mr-3 ml-3"
              :selected="selected"
              :ai-element="element"
              :config="element.config"
              @inspect="inspect"
              @update-state="$emit('update-state')"
              :screen-type="screenType"
            />
          </div>
        </div>

        <div v-else :id="element.config.name ? element.config.name : undefined">
          <div class="m-2" :class="{ card: selected === element }">
            <div
              v-if="selected === element"
              class="card-header form-element-header d-flex align-items-center"
            >
              <i class="fas fa-arrows-alt-v mr-1 text-muted" />
              <i
                v-if="element.config.icon"
                :class="element.config.icon"
                class="mr-2 ml-1"
              />
              {{ element.config.name || $t("Variable Name") }}
              <b-badge
                v-if="isInClipboard(items[index]) && screenType === 'form'"
                data-cy="copied-badge"
                class="m-2 custom-badge"
                pill
              >
                <i class="far fa-check-circle"></i>
                <span class="pl-2">{{ $t('Copied')}}</span>
              </b-badge>
              <div class="ml-auto">
                <clipboard-button
                  v-if="screenType === 'form'"
                  :index="index"
                  :config="element.config"
                  :isInClipboard="isInClipboard(items[index])"
                  :addTitle="$t('Add to clipboard')"
                  :removeTitle="$t('Remove from clipboard')"
                  @addToClipboard="addToClipboard(items[index])"
                  @removeFromClipboard="removeFromClipboard(items[index])"
                />
                <button
                  class="btn btn-sm btn-primary mr-2"
                  :title="$t('Copy Control')"
                  @click="duplicateItem(index)"
                >
                  <i class="fas fa-copy text-light" />
                </button>
                <button
                  class="btn btn-sm btn-danger"
                  :aria-label="$t('Delete')"
                  @click="deleteItem(index)"
                >
                  <i class="far fa-trash-alt text-light" />
                </button>
              </div>
            </div>

            <component
              v-bind="element.config"
              :is="element['editor-component']"
              class="p-3"
              :class="[
                elementCssClass(element),
                { 'prevent-interaction': !element.config.interactive }
              ]"
              :tabindex="element.config.interactive ? 0 : -1"
              :config="element.config"
              :screen-type="screenType"
              @input="onInteractiveContentInput(element, $event)"
              @update:model-value="
                onInteractiveContentInput(element, $event)
              "
            />
          </div>
        </div>
      </div>
    </draggable>
  </div>
</template>

<script>
import draggable from '@/components/common/Draggable.vue';
import _ from "lodash";
import {
  FormCheckbox,
  FormDatePicker,
  FormHtmlEditor,
  FormHtmlViewer,
  FormInput,
  FormSelectList,
  FormTextArea
} from "@processmaker/vue-form-elements";
import { HasColorProperty } from "@/mixins";
import { Clipboard } from "@/mixins";
import ClipboardButton from '../ClipboardButton.vue';
import * as renderer from "@/components/renderer";
import { coerceHtmlContent } from "@/utils/coerceHtmlContent";

export default {
  name: "Loop",
  components: {
    draggable,
    FormInput,
    FormSelectList,
    FormCheckbox,
    FormTextArea,
    FormDatePicker,
    FormHtmlEditor,
    FormHtmlViewer,
    ClipboardButton,
    ...renderer
  },
  mixins: [HasColorProperty, Clipboard],
  props: [
    "value",
    "modelValue",
    "name",
    "config",
    "selected",
    "validationErrors",
    "screenType"
  ],
  data() {
    return {
      items: [],
      cancelledJobs: []
    };
  },
  watch: {
    modelValue: {
      handler() {
        this.syncItemsFromParent();
      },
      immediate: true
    },
    value: {
      handler() {
        this.syncItemsFromParent();
      },
      immediate: true
    },
    items() {
      this.$emit("input", this.items);
      this.$emit("update:modelValue", this.items);
    }
  },
  mounted() {
    if (
      !localStorage.getItem("cancelledJobs") ||
      localStorage.getItem("cancelledJobs") === "null"
    ) {
      this.cancelledJobs = [];
    } else {
      this.cancelledJobs = JSON.parse(localStorage.getItem("cancelledJobs"));
    }
    window.ProcessMaker.EventBus.$on("ai-form-generated", (formItems, nonce) => {
      this.previewAiChanges(formItems, nonce);
    });
    window.ProcessMaker.EventBus.$on("ai-form-progress-updated", (progress, nonce) => {
      this.updateProgress(progress, nonce);
    });
  },
  methods: {
    onInteractiveContentInput(element, payload) {
      if (!element?.config?.interactive) {
        return;
      }
      element.config.content = coerceHtmlContent(payload);
    },
    syncItemsFromParent() {
      const fromParent =
        this.modelValue !== undefined && this.modelValue !== null
          ? this.modelValue
          : this.value;
      this.items = Array.isArray(fromParent) ? fromParent : [];
    },
    hasError(element) {
      if (!this.validationErrors) {
        return false;
      }
      return this.validationErrors.some(({ item }) => item === element);
    },
    inspect(element) {
      this.$emit("inspect", element);
    },
    deleteItem(index) {
      // Remove the item from the array in currentPage
      this.items.splice(index, 1);
      this.$emit("update-state");
    },
    duplicateItem(index) {
      const duplicate = _.cloneDeep(this.items[index]);
      this.items.push(duplicate);
      this.$emit("update-state");
    },
    isAiSection(element) {
      return element.component === "AiSection";
    },
    aiPreview(element) {
      return element.items && element.items[0] && element.items[0].length;
    },
    applyAiChanges(element) {
      window.ProcessMaker.EventBus.$emit("apply-ai-changes", element);
    },
    previewAiChanges(formItems, nonce) {
      this.items.forEach((item) => {
        if (
          item.component === "AiSection" &&
          nonce === item.config.aiConfig.nonce
        ) {
          item.items = JSON.parse(JSON.stringify(formItems));
        }
      });
    },
    updateProgress(progress, nonce) {
      this.items.forEach((item) => {
        if (
          item.component === "AiSection" &&
          nonce === item.config.aiConfig.nonce
        ) {
          if (this.cancelledJobs.some((element) => element === nonce)) {
            return;
          }
          item.config.aiConfig.progress = progress;
        }
      });
    },
    /**
     * Triggered when the draggable container is changed.
     */
    onChange(e) {
      this.$emit("update-state");
    },
  }
};
</script>

<style lang="scss" scoped>
.hasError {
  border: 1px solid red;
  border-radius: 0.25rem;

  .form-element-header {
    border-bottom: 1px solid red;
    color: red;
  }
}

.column-draggable {
  border: 1px dashed #000;
  min-height: 80px;
  content: "Drag Controls";
}

.selected .column-draggable {
  border: none;
}

.control-item {
  position: relative;

  .delete {
    position: absolute;
    top: 0px;
    right: 0px;
    display: none;
  }

  &.selected,
  &:hover {
    .mask {
      border: 1px solid red;
    }

    .delete {
      display: inline-block;
    }
  }

  .mask {
    position: absolute;
    top: 0px;
    left: 0px;
    background-color: rgba(0, 0, 0, 0);
    width: 100%;
    height: 100%;
  }
}

.ai-section-card {
  border: 1px solid #8ab8ff !important;
}

.ai-section-card .card-header {
  background: #cbdfff;
}
.pulse {
  animation: pulse-animation 2s infinite;
}

@keyframes pulse-animation {
  0% {
    box-shadow: 0 0 0 0px rgb(28 114 194 / 50%);
  }
  100% {
    box-shadow: 0 0 0 13px rgba(0, 0, 0, 0);
  }
}
.custom-badge {
  background-color: #D1F4D7 !important;
  color: #06723A !important;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  font-weight: 500;
  font-size: 14px;
}
</style>
