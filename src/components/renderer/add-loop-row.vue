<template>
  <div>
    <b-row v-if="error" class="justify-content-start">
      <b-col md="auto">
        <div class="invalid-feedback d-block">{{ error }}</div>
      </b-col>
    </b-row>

    <b-row
      v-if="canAddOrRemove"
      class="justify-content-md-center"
    >
      <b-col md="auto">
        <b-button
          size="sm"
          variant="secondary"
          class="ml-1 mr-1"
          :title="$t('Add Item')"
          :data-cy="`loop-${config.name}-add`"
          @click="add"
        >
          <i class="fas fa-plus" />
        </b-button>
        <b-button
          v-if="value.length > 0"
          size="sm"
          variant="outline-danger"
          class="ml-1 mr-1"
          :title="$t('Delete Item')"
          :data-cy="`loop-${config.name}-remove`"
          @click="removeConfirm"
        >
          <i class="fas fa-minus" />
        </b-button>
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  props: {
    value: Array,
    config: Object,
    error: String
  },
  computed: {
    isDisabled() {
      return Boolean(
        this.config
        && (this.config.disabled || this.config.readonly || this.config.editable === false)
      );
    },
    canAddOrRemove() {
      return Boolean(
        this.value
        && this.config
        && this.config.settings
        && this.config.settings.add
        && !this.isDisabled
      );
    }
  },
  methods: {
    async add() {
      if (this.isDisabled) {
        return;
      }
      this.value.push({});
    },
    remove() {
      if (this.isDisabled) {
        return;
      }
      const removed = this.value.pop();
      window.ProcessMaker.EventBus.$emit("removed-loop", this, removed);
    },
    removeConfirm() {
      if (this.isDisabled) {
        return;
      }
      const message = this.$t("Are you sure you want to delete this?");
      window.ProcessMaker.confirmModal(this.$t("Caution!"), message, "", () => {
        this.remove();
      });
    }
  }
};
</script>
