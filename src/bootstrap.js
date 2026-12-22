/* eslint-disable vue/multi-word-component-names */
/* eslint-disable import/extensions */
/* eslint-disable import/no-unresolved */
/* eslint-disable import/no-extraneous-dependencies */
import { createStore } from "vuex";
import createEventBus from "@/createEventBus";
import i18next from "i18next";
import axios from "axios";
import { cacheAdapterEnhancer } from "axios-extensions";
import { LRUCache } from "lru-cache";
import VueFormElements from "@processmaker/vue-form-elements";
import { configure } from "@storybook/test";
import undoRedoModule from "@/store/modules/undoRedoModule";
import globalErrorsModule from "@/store/modules/globalErrorsModule";
import ScreenBuilder from "@/components";
import "bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "@processmaker/vue-form-elements/dist/vue-form-elements.css";
import "@/assets/css/custom.css";

// For QA: Set default testIdAttribute to "data-test"
configure({ testIdAttribute: "data-test" });

i18next.init({ lng: "en" });

export const store = createStore({
  modules: {
    globalErrorsModule,
    undoRedoModule
  }
});

const eventBus = createEventBus();

// get cache config from header
const cacheEnabled = document.head.querySelector(
  "meta[name='screen-cache-enabled']"
);
const cacheTimeout = document.head.querySelector(
  "meta[name='screen-cache-timeout']"
);
const secureHandlerToggleVisibleMeta = document.head.querySelector(
  "meta[name='screen-secure-handler-toggle-visible']"
);

// Get the current protocol, hostname, and port
const { protocol, hostname, port } = window.location;
window.ProcessMaker = {
  isStub: true,
  user: {
    id: 1,
    lang: "en"
  },
  app: {
    url: `${protocol}//${hostname}:${port}`
  },
  EventBus: eventBus,
  confirmModal(title, message, variant, callback) {
    // eslint-disable-next-line no-alert
    if (window.confirm(`${title}: ${message}`)) {
      callback();
    }
  },
  // eslint-disable-next-line no-unused-expressions, no-unused-vars
  alert() {},
  screen: {
    cacheEnabled: cacheEnabled ? cacheEnabled.content === "true" : false,
    cacheTimeout: cacheTimeout ? Number(cacheTimeout.content) : 0,
    secureHandlerToggleVisible: !!Number(
      secureHandlerToggleVisibleMeta?.content
    )
  }
};
window.Echo = {
  listeners: [],
  private() {
    return {
      notification(callback) {
        window.Echo.listeners.push({ callback });
      },
      stopListening() {
        window.Echo.listeners.splice(0);
      },
      listen(event, callback) {
        window.Echo.listeners.push({ event, callback });
      }
    };
  }
};

// axios
window.axios = axios.create({
  baseURL: "/api/1.0/",
  adapter: cacheAdapterEnhancer(axios.getAdapter(axios.defaults.adapter), {
    enabledByDefault: window.ProcessMaker.screen.cacheEnabled,
    cacheFlag: "useCache",
    defaultCache: new LRUCache({
      ttl: window.ProcessMaker.screen.cacheTimeout,
      max: 100
    })
  })
});

window.ProcessMaker.apiClient = window.axios;

export function setupScreenBuilderApp(app) {
  app.config.globalProperties.$t = (key) => i18next.t(key) || key;
  app.use(store);
  app.use(ScreenBuilder);
  app.use(VueFormElements);
}

export default { ScreenBuilder, setupScreenBuilderApp };
