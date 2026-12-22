// Import our components
import VueFormElements from "@processmaker/vue-form-elements";
import { createStore } from "vuex";
import VueFormBuilder from "./vue-form-builder.vue";
import VueFormRenderer from "./vue-form-renderer.vue";
import * as renderer from "./renderer";
import FormMultiColumn from "./renderer/form-multi-column.vue";
import * as inspector from "./inspector";
import FormBuilderControls from "../form-builder-controls";
import Task from "./task.vue";
import Loop from "./editor/loop.vue";
import DynamicPanel from "./editor/dynamic-panel-editor.vue";
import MultiColumn from "./editor/multi-column.vue";
import FormLoop from "./renderer/form-loop.vue";
import FormDynamicPanel from "./renderer/form-dynamic-panel.vue";
import NewFormMultiColumn from "./renderer/new-form-multi-column.vue";
import FormNestedScreen from "./renderer/form-nested-screen.vue";
import ScreenRenderer from "./screen-renderer.vue";
import AddLoopRow from "./renderer/add-loop-row.vue";
import FormRecordList from "./renderer/form-record-list.vue";
import FormImage from "./renderer/form-image.vue";
import FormAvatar from "./renderer/form-avatar.vue";
import "@processmaker/vue-form-elements/dist/vue-form-elements.css";
import FormButton from "./renderer/form-button.vue";
import FileUpload from "./renderer/file-upload.vue";
import FileDownload from "./renderer/file-download.vue";
import FormMaskedInput from "./renderer/form-masked-input.vue";
import DefaultLoadingSpinner from "./utils/default-loading-spinner.vue";
import DataProvider from "../DataProvider";
import { cacheAdapterEnhancer } from "axios-extensions";
import { LRUCache } from "lru-cache";
import globalErrorsModule from "../store/modules/globalErrorsModule";
import undoRedoModule from "../store/modules/undoRedoModule";
import clipboardModule from "../store/modules/clipboardModule";
import BasicSearch from "./basic-search.vue";
import ComputedProperties from "./computed-properties.vue";
import CustomCSS from "./custom-css.vue";
import WatchersForm from "./watchers-form.vue";
import WatchersList from "./watchers-list.vue";
import WatchersPopup from "./watchers-popup.vue";
import WatchersSynchronous from "./watchers-synchronous.vue";
import {
  DataFormatProperty,
  DataTypeBooleanProperty,
  DataTypeDateTimeProperty,
  DataTypeProperty,
  DataTypeWithoutDateProperty
} from "../VariableDataTypeProperties";
import FormListTable from "./renderer/form-list-table.vue";
import FormAnalyticsChart from "./renderer/form-analytics-chart.vue";
import accordions from "@/components/accordions";
import VariableNameGenerator from "@/components/VariableNameGenerator";
import { LinkButton, CaseProgressBar } from "./renderer";
import "../assets/css/tabs.css";
import FormCollectionRecordControl from "./renderer/form-collection-record-control.vue";
import FormCollectionViewControl from "./renderer/form-collection-view-control.vue";
import VueRenderPreview from "./renderer/vueRender/VueRenderPreview.vue";
import VueRenderEditor from "./renderer/vueRender/VueRenderEditor.vue";
import { installBootstrap } from "./bootstrap";
import SimpleUploader from "./common/SimpleUploader";

const rendererComponents = {
  ...renderer,
  FormMultiColumn
};
export { default as globalProperties, formTypes } from "../global-properties";
export {
  bgcolorProperty,
  colorProperty,
  javascriptReservedKeywords,
  keyNameProperty,
  labelProperty,
  buttonLabelProperty,
  placeholderProperty,
  helperTextProperty,
  readonlyProperty,
  disabledProperty,
  validationRulesProperty,
  toggleStyleProperty,
  buttonVariantStyleProperty,
  linkVariantStyleProperty,
  defaultValueProperty,
  buttonTypeEvent,
  tooltipProperty,
  deviceVisibilityProperty,
  LoadingSubmitButtonProperty,
  LabelSubmitButtonProperty
} from "../form-control-common-properties";

// Export our named exports
export {
  VueFormBuilder,
  VueFormRenderer,
  inspector,
  rendererComponents as renderer,
  FormBuilderControls,
  Task,
  BasicSearch,
  ComputedProperties,
  CustomCSS,
  WatchersForm,
  WatchersList,
  WatchersPopup,
  WatchersSynchronous,
  DataTypeProperty,
  DataTypeWithoutDateProperty,
  DataTypeBooleanProperty,
  DataTypeDateTimeProperty,
  DataFormatProperty,
  globalErrorsModule,
  accordions,
  VariableNameGenerator
};
export * from "./inspector";
export * from "./renderer";
export * as Currencies from "../currency.json";
export * from "./utils";
export * from "./editor";
export * from "../mixins";

/**
 * Gets the screen parent or null if don't have
 * @returns {object|null}
 */
function findScreenOwner(control) {
  let owner = control?.$parent;
  while (owner) {
    const isScreen = owner.$options?.name === "ScreenContent"
      || owner.$?.type?.name === "ScreenContent";
    if (isScreen) {
      return owner;
    }
    owner = owner.$parent;
  }
  return null;
}

function createScreenStore() {
  return createStore({
    modules: {
      globalErrorsModule,
      // @todo Improve how to load this module, it is used only in the form builder, not used in the form renderer.
      undoRedoModule,
      clipboardModule
    }
  });
}

// Export our Vue plugin as our default
export default {
  install(app) {
    // First check to see if we're already installed
    /* istanbul ignore next */
    if (app._processMakerVueFormBuilderInstalled) {
      return;
    }

    // Boolean flag to see if we're already installed
    app._processMakerVueFormBuilderInstalled = true;

    installBootstrap(app);
    app.use(SimpleUploader);

    // Register the builder and renderer
    app.component("AddLoopRow", AddLoopRow);
    app.component("FormImage", FormImage);
    app.component("FormAvatar", FormAvatar);
    app.component("FormLoop", FormLoop);
    app.component("FormDynamicPanel", FormDynamicPanel);
    app.component("FormMultiColumn", FormMultiColumn);
    app.component("FormNestedScreen", FormNestedScreen);
    app.component("FormRecordList", FormRecordList);
    app.component("Loop", Loop);
    app.component("DynamicPanel", DynamicPanel);
    app.component("MultiColumn", MultiColumn);
    app.component("NewFormMultiColumn", NewFormMultiColumn);
    app.component("ScreenRenderer", ScreenRenderer);
    app.component("Task", Task);
    app.component("VueFormBuilder", VueFormBuilder);
    app.component("VueFormRenderer", VueFormRenderer);
    app.component("vue-form-renderer", VueFormRenderer);
    app.component("DefaultLoadingSpinner", DefaultLoadingSpinner);
    app.use(VueFormElements);
    // VFE also registers B* shims; re-apply ours so imperative modal APIs win
    installBootstrap(app);
    app.component("VueRenderPreview", VueRenderPreview);
    app.component("VueRenderEditor", VueRenderEditor);
    app.component("FormButton", FormButton);
    app.component("FileUpload", FileUpload);
    app.component("FileDownload", FileDownload);
    app.component("FormAnalyticsChart", FormAnalyticsChart);
    app.component("FormMaskedInput", FormMaskedInput);
    app.use(DataProvider);

    const store = createScreenStore();
    app.use(store);
    app.component("FormListTable", FormListTable);
    app.component("LinkButton", LinkButton);
    app.component("CaseProgressBar", CaseProgressBar);
    app.component("FormCollectionRecordControl", FormCollectionRecordControl);
    app.component("FormCollectionViewControl", FormCollectionViewControl);

    // Helper to access data reference.
    app.mixin({
      methods: {
        getScreenDataReference(customProperties = null, setter = null) {
          const control = this;
          const screen = findScreenOwner(control);
          return screen.getDataReference(customProperties, setter);
        }
      }
    });
  }
};

/**
 * Initialize the axios cache adapter
 *
 * @param {Object} apiClient
 * @param {Object} screenConfig
 */
export function initializeScreenCache(apiClient, screenConfig) {
  apiClient.defaults.adapter = cacheAdapterEnhancer(
    apiClient.defaults.adapter,
    {
      enabledByDefault: window.ProcessMaker.screen.cacheEnabled,
      cacheFlag: "useCache",
      defaultCache: new LRUCache({
        ttl: window.ProcessMaker.screen.cacheTimeout,
        max: 100
      })
    }
  );
}
