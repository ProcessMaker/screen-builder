/**
 * Minimal Vue 3 replacement for vue-simple-uploader used by file-upload.vue.
 */
import { defineComponent, h, provide, inject, ref, computed } from "vue";

const UploaderKey = Symbol("simple-uploader");

const UploaderBtn = defineComponent({
  name: "UploaderBtn",
  props: {
    attrs: { type: Object, default: () => ({}) }
  },
  setup(props, { slots }) {
    const uploader = inject(UploaderKey, null);
    const onChange = (event) => {
      const files = Array.from(event.target.files || []);
      if (uploader) {
        uploader.addFiles(files);
      }
      event.target.value = "";
    };
    return () =>
      h("label", { class: "uploader-btn btn btn-primary mb-0", style: { cursor: "pointer" } }, [
        h("input", {
          type: "file",
          style: { display: "none" },
          multiple: true,
          onChange,
          ...props.attrs
        }),
        slots.default ? slots.default() : "Select files"
      ]);
  }
});

const UploaderUnsupport = defineComponent({
  name: "UploaderUnsupport",
  setup(_, { slots }) {
    return () => h("div", { class: "uploader-unsupport d-none" }, slots.default ? slots.default() : []);
  }
});

const UploaderList = defineComponent({
  name: "UploaderList",
  setup(_, { slots }) {
    const uploader = inject(UploaderKey, null);
    return () => {
      const files = uploader ? uploader.files.value : [];
      if (slots.default) {
        return h(
          "div",
          { class: "uploader-list" },
          files.map((file) => slots.default({ file }))
        );
      }
      return h(
        "ul",
        { class: "uploader-list list-unstyled" },
        files.map((file) => h("li", { key: file.id }, file.name))
      );
    };
  }
});

const UploaderFiles = defineComponent({
  name: "UploaderFiles",
  setup(_, { slots }) {
    return () => h("div", { class: "uploader-files" }, slots.default ? slots.default() : []);
  }
});

const UploaderFile = defineComponent({
  name: "UploaderFile",
  props: {
    file: { type: Object, required: true }
  },
  setup(props, { slots }) {
    return () =>
      h("div", { class: "uploader-file" }, slots.default ? slots.default({ file: props.file }) : props.file.name);
  }
});

const Uploader = defineComponent({
  name: "Uploader",
  props: {
    options: { type: Object, default: () => ({}) },
    fileStatusText: { type: [Object, Function], default: null },
    autoStart: { type: Boolean, default: true }
  },
  emits: ["file-added", "file-success", "file-error", "file-removed", "complete"],
  setup(props, { emit, slots, expose }) {
    const files = ref([]);
    let idSeq = 0;

    const addFiles = (nativeFiles) => {
      nativeFiles.forEach((nativeFile) => {
        const file = {
          id: `file-${++idSeq}`,
          name: nativeFile.name,
          size: nativeFile.size,
          file: nativeFile,
          progress: 0,
          completed: false,
          error: false
        };
        files.value.push(file);
        emit("file-added", file);
        if (props.autoStart) {
          // Host (file-upload.vue) typically handles actual upload via events / custom logic.
          file.progress = 100;
          file.completed = true;
          emit("file-success", file, {}, "{}");
        }
      });
      emit("complete");
    };

    const removeFile = (file) => {
      files.value = files.value.filter((f) => f.id !== file.id);
      emit("file-removed", file);
    };

    const api = {
      files,
      addFiles,
      removeFile,
      options: computed(() => props.options)
    };

    provide(UploaderKey, api);
    expose(api);

    return () => h("div", { class: "uploader" }, slots.default ? slots.default() : []);
  }
});

export default {
  install(app) {
    app.component("uploader", Uploader);
    app.component("uploader-btn", UploaderBtn);
    app.component("uploader-unsupport", UploaderUnsupport);
    app.component("uploader-list", UploaderList);
    app.component("uploader-files", UploaderFiles);
    app.component("uploader-file", UploaderFile);
  }
};

export { Uploader, UploaderBtn, UploaderList, UploaderFile, UploaderFiles, UploaderUnsupport };
