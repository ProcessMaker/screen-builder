<template>
  <component :is="tag" ref="root" :class="rootClass" v-bind="rootAttrs">
    <slot />
  </component>
</template>

<script>
import Sortable from "sortablejs";

/**
 * Vue 3 compatible stand-in for vuedraggable v2 usage
 * (default slot + v-for children) used throughout screen-builder.
 */
export default {
  name: "Draggable",
  inheritAttrs: false,
  props: {
    modelValue: { type: Array, default: undefined },
    value: { type: Array, default: undefined },
    list: { type: Array, default: undefined },
    tag: { type: String, default: "div" },
    options: { type: Object, default: () => ({}) },
    clone: { type: Function, default: null },
    move: { type: Function, default: null },
    componentData: { type: Object, default: null },
    itemKey: { type: [String, Function], default: null },
    group: { type: [String, Object], default: undefined },
    sort: { type: Boolean, default: undefined },
    ghostClass: { type: String, default: undefined },
    dragClass: { type: String, default: undefined },
    chosenClass: { type: String, default: undefined },
    handle: { type: String, default: undefined },
    filter: { type: String, default: undefined },
    draggable: { type: String, default: undefined },
    swapThreshold: { type: Number, default: undefined },
    distance: { type: Number, default: undefined },
    delay: { type: Number, default: undefined },
    delayOnTouchOnly: { type: Boolean, default: undefined },
    forceFallback: { type: Boolean, default: undefined },
    fallbackOnBody: { type: Boolean, default: undefined },
    preventOnFilter: { type: Boolean, default: undefined },
    disabled: { type: Boolean, default: false }
  },
  emits: [
    "input",
    "update:modelValue",
    "change",
    "start",
    "end",
    "add",
    "remove",
    "update",
    "sort",
    "choose",
    "unchoose",
    "filter",
    "clone"
  ],
  computed: {
    currentList() {
      if (this.list) {
        return this.list;
      }
      if (this.modelValue !== undefined) {
        return this.modelValue;
      }
      return this.value || [];
    },
    rootClass() {
      return this.componentData?.class || this.$attrs.class || null;
    },
    rootAttrs() {
      const skip = new Set([
        "class",
        "group",
        "sort",
        "ghostClass",
        "dragClass",
        "chosenClass",
        "handle",
        "filter",
        "draggable",
        "swapThreshold",
        "animation",
        "delay",
        "delayOnTouchOnly",
        "forceFallback",
        "fallbackClass",
        "fallbackOnBody",
        "fallbackTolerance",
        "preventOnFilter",
        "distance"
      ]);
      return Object.fromEntries(
        Object.entries(this.$attrs).filter(([key]) => !skip.has(key) && !key.startsWith("on"))
      );
    },
    resolvedGroup() {
      const raw =
        this.group !== undefined
          ? this.group
          : this.options.group !== undefined
            ? this.options.group
            : this.$attrs.group;
      if (raw == null) {
        return undefined;
      }
      if (typeof raw === "string") {
        return { name: raw };
      }
      // Avoid Sortable seeing a reactive Proxy as a plain config issue
      return {
        name: raw.name,
        pull: raw.pull,
        put: raw.put,
        revertClone: raw.revertClone
      };
    }
  },
  watch: {
    disabled(value) {
      if (this._sortable) {
        this._sortable.option("disabled", value);
      }
    }
  },
  mounted() {
    this.initSortable();
  },
  beforeUnmount() {
    this.destroySortable();
  },
  methods: {
    getRootEl() {
      const el = this.$refs.root;
      return el && (el.$el || el);
    },
    destroySortable() {
      if (this._sortable) {
        this._sortable.destroy();
        this._sortable = null;
      }
      const root = this.getRootEl();
      if (root && root.__draggable_component__ === this) {
        delete root.__draggable_component__;
      }
    },
    initSortable() {
      const root = this.getRootEl();
      if (!root) {
        return;
      }

      this.destroySortable();
      root.__draggable_component__ = this;

      const opts = {
        animation: 150,
        // Nested overflow:auto/hidden columns break HTML5 DnD hit-testing;
        // fallback ghost attached to body keeps cross-panel drops working.
        forceFallback:
          this.forceFallback !== undefined ? this.forceFallback : true,
        fallbackOnBody:
          this.fallbackOnBody !== undefined ? this.fallbackOnBody : true,
        emptyInsertThreshold: 40,
        ...this.options
      };

      [
        "sort",
        "ghostClass",
        "dragClass",
        "chosenClass",
        "handle",
        "filter",
        "draggable",
        "swapThreshold",
        "distance",
        "delay",
        "delayOnTouchOnly",
        "forceFallback",
        "fallbackOnBody",
        "preventOnFilter"
      ].forEach((key) => {
        if (this[key] !== undefined) {
          opts[key] = this[key];
        } else if (this.$attrs[key] !== undefined) {
          opts[key] = this.$attrs[key];
        }
      });

      if (this.resolvedGroup !== undefined) {
        opts.group = this.resolvedGroup;
      }

      // Ensure clone-from-palette keeps pull:'clone' when a clone fn is provided
      if (this.clone && opts.group) {
        if (typeof opts.group === "string") {
          opts.group = { name: opts.group, pull: "clone", put: false };
        } else if (opts.group.pull === undefined) {
          opts.group = { ...opts.group, pull: "clone" };
        }
      }

      opts.disabled = this.disabled;

      this._sortable = Sortable.create(root, {
        ...opts,
        onStart: (evt) => this.onDragStart(evt),
        onClone: (evt) => this.onDragClone(evt),
        onEnd: (evt) => this.onDragEnd(evt),
        onAdd: (evt) => this.onAdd(evt),
        onUpdate: (evt) => this.onUpdate(evt),
        onRemove: (evt) => this.onRemove(evt),
        onSort: (evt) => this.$emit("sort", evt),
        onChoose: (evt) => this.$emit("choose", evt),
        onUnchoose: (evt) => this.$emit("unchoose", evt),
        onFilter: (evt) => this.$emit("filter", evt),
        onMove: (evt, originalEvent) => {
          if (typeof this.move === "function") {
            return this.move(evt, originalEvent);
          }
          return true;
        }
      });
    },
    getItemAt(index, fromEl) {
      const comp =
        (fromEl && fromEl.__draggable_component__) ||
        this;
      const list = comp.currentList || [];
      return list[index];
    },
    prepareDragData(evt) {
      const source = this.getItemAt(evt.oldIndex, evt.from || this.getRootEl());
      if (source == null) {
        return null;
      }
      const fromComp = (evt.from && evt.from.__draggable_component__) || this;
      const shouldClone =
        typeof fromComp.clone === "function" ||
        fromComp.resolvedGroup?.pull === "clone" ||
        this.resolvedGroup?.pull === "clone";
      if (shouldClone && typeof fromComp.clone === "function") {
        return fromComp.clone(source);
      }
      if (shouldClone) {
        try {
          return JSON.parse(JSON.stringify(source));
        } catch (error) {
          return { ...source };
        }
      }
      return source;
    },
    onDragStart(evt) {
      const data = this.prepareDragData(evt);
      evt.item._underlying_vm_ = data;
      if (evt.clone) {
        evt.clone._underlying_vm_ = data;
      }
      this.$emit("start", evt);
    },
    onDragClone(evt) {
      // Sortable clone event: keep data on the clone node
      const data =
        evt.item?._underlying_vm_ ||
        this.prepareDragData(evt);
      if (evt.clone) {
        evt.clone._underlying_vm_ = data;
      }
      if (evt.item) {
        evt.item._underlying_vm_ = data;
      }
      this.$emit("clone", evt);
    },
    emitList(next) {
      if (this.list) {
        // :list mutates in place (vuedraggable v2 behavior)
        this.list.splice(0, this.list.length, ...next);
      }
      this.$emit("input", next);
      this.$emit("update:modelValue", next);
    },
    onUpdate(evt) {
      if (evt.from !== evt.to) {
        return;
      }
      const list = this.currentList.slice();
      const moved = list.splice(evt.oldIndex, 1)[0];
      list.splice(evt.newIndex, 0, moved);
      this.emitList(list);
      this.$emit("change", {
        moved: {
          element: moved,
          oldIndex: evt.oldIndex,
          newIndex: evt.newIndex
        }
      });
      this.$emit("update", evt);
    },
    onAdd(evt) {
      const list = this.currentList.slice();
      let element = evt.item && evt.item._underlying_vm_;

      if (element == null) {
        element = this.prepareDragData(evt);
      }

      // Remove the DOM node Sortable inserted; Vue re-renders from list
      if (evt.item && evt.item.parentNode) {
        evt.item.parentNode.removeChild(evt.item);
      }

      if (element == null) {
        this.$emit("add", evt);
        return;
      }

      list.splice(evt.newIndex, 0, element);
      this.emitList(list);
      this.$emit("change", {
        added: { element, newIndex: evt.newIndex }
      });
      this.$emit("add", evt);
    },
    onRemove(evt) {
      // pull:'clone' should not remove from source; still guard
      const group = this.resolvedGroup;
      if (group && group.pull === "clone") {
        this.$emit("remove", evt);
        return;
      }
      const list = this.currentList.slice();
      const removed = list.splice(evt.oldIndex, 1)[0];
      this.emitList(list);
      this.$emit("change", {
        removed: { element: removed, oldIndex: evt.oldIndex }
      });
      this.$emit("remove", evt);
    },
    onDragEnd(evt) {
      this.$emit("end", evt);
    }
  }
};
</script>
