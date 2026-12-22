<template>
  <div v-if="showOptionCard" class="card">
    <div v-if="optionCardType == 'insert'" class="card-header pl-2">
      {{ $t("Add Option") }}
    </div>
    <div v-else class="card-header">
      {{ $t("Edit Option") }}
    </div>
    <div class="card-body p-2">
      <label for="option-value">{{ $t("Value") }}</label>
      <b-form-input
        id="option-value"
        v-model="localValue"
        :class="optionKeyClass"
      />
      <div v-if="optionError" class="invalid-feedback d-block text-right">
        <div>{{ optionError }}</div>
      </div>
      <label class="mt-3" for="option-content">{{ $t("Content") }}</label>
      <b-form-input id="option-content" v-model="localContent" />
      <div class="card-footer pr-1 mt-3 text-right">
        <button
          type="button"
          class="btn btn-sm btn-outline-secondary mr-3"
          @click="showOptionCard = false"
        >
          {{ $t("Close") }}
        </button>
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          @click="addOption()"
        >
          {{ $t("Save") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  inheritAttrs: false,
  props: {
    optionValue: { type: [String, Number], default: "" },
    optionContent: { type: [String, Number], default: "" },
    showOptionCard: { type: Boolean, default: false },
    optionCardType: { type: String, default: "insert" },
    optionError: { type: String, default: "" },
    optionKeyClass: { type: [String, Object, Array], default: null }
  },
  emits: ["update:optionValue", "update:optionContent", "add-option"],
  data() {
    return {
      localValue: this.optionValue,
      localContent: this.optionContent
    };
  },
  watch: {
    optionValue(val) {
      this.localValue = val;
    },
    optionContent(val) {
      this.localContent = val;
    },
    localValue(val) {
      this.$emit("update:optionValue", val);
    },
    localContent(val) {
      this.$emit("update:optionContent", val);
    }
  },
  methods: {
    addOption() {
      this.$emit("add-option", {
        value: this.localValue,
        content: this.localContent
      });
    }
  }
};
</script>
