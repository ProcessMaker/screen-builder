/* istanbul ignore file */
import { createApp } from "vue";
import { createStore } from "vuex";
import createEventBus from "@/createEventBus";
import App from "./App.vue";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.css";
import i18next from "i18next";
import "@processmaker/vue-form-elements/dist/vue-form-elements.css";
import axios from "axios";
import { cacheAdapterEnhancer } from "axios-extensions";
import { LRUCache } from "lru-cache";
import undoRedoModule from "@/store/modules/undoRedoModule";
import globalErrorsModule from "@/store/modules/globalErrorsModule";
import clipboardModule from "@/store/modules/clipboardModule";
import ScreenBuilder from "@/components";
import TestComponents from "../tests/components";

i18next.init({ lng: "en" });

const store = createStore({
  modules: {
    globalErrorsModule,
    undoRedoModule,
    clipboardModule
  }
});

window.exampleScreens = [
  {
    id: 1,
    screen_category_id: 1,
    title: "Sub screen example",
    description: "A sub screen example",
    type: "FORM",
    config: [
      {
        name: "Sub screen example",
        items: [
          {
            config: {
              icon: "far fa-square",
              label: "First name",
              name: "firstname",
              placeholder: "",
              validation: "",
              helper: null,
              type: "text",
              dataFormat: "string",
              customCssSelector: "first-name"
            },
            inspector: [],
            component: "FormInput",
            "editor-component": "FormInput",
            "editor-control": "FormInput",
            label: "Line Input",
            value: "__vue_devtool_undefined__"
          },
          {
            config: {
              icon: "far fa-square",
              label: "Last name",
              name: "lastname",
              placeholder: "",
              validation: "",
              helper: null,
              type: "text",
              dataFormat: "string",
              customCssSelector: ""
            },
            inspector: [],
            component: "FormInput",
            "editor-component": "FormInput",
            "editor-control": "FormInput",
            label: "Line Input",
            value: "__vue_devtool_undefined__"
          }
        ]
      }
    ],
    computed: [],
    watchers: [],
    custom_css: "[selector='first-name'] label { font-style: italic; }",
    status: "ACTIVE"
  }
];

const exampleUsers = [
  {
    id: 1,
    username: "admin",
    status: "ACTIVE",
    fullname: "Administrator"
  },
  {
    id: 2,
    username: "jdavis",
    status: "INACTIVE",
    fullname: "Jonathan Davis"
  }
];

const exampleGroups = [
  {
    id: 1,
    name: "Super Users",
    status: "ACTIVE"
  },
  {
    id: 2,
    name: "Metalheads",
    status: "INACTIVE"
  }
];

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

const eventBus = createEventBus();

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
  setValidatorLanguage() {
    window.ProcessMaker.user.lang = "en";
  },
  apiClient: {
    create() {
      return this;
    },
    defaults: {
      headers: {
        common: {
          "X-CSRF-TOKEN": "token"
        }
      }
    },
    // Standalone stub has no axios-extensions cache; mirror useCache for Select List Cache tests.
    // Store in-flight promises so concurrent loop rows share one request.
    _getCache: new Map(),
    get(url, params) {
      const useCache =
        params?.useCache ||
        (window.ProcessMaker?.screen?.cacheEnabled && params?.useCache !== false);
      const cacheKey = `${url}|${JSON.stringify(params?.params || {})}`;
      if (useCache && this._getCache.has(cacheKey)) {
        return this._getCache.get(cacheKey);
      }
      const request = this._getUncached(url, params).then((response) => {
        if (useCache) {
          const ttl = window.ProcessMaker?.screen?.cacheTimeout || 5000;
          setTimeout(() => this._getCache.delete(cacheKey), ttl);
        }
        return response;
      });
      if (useCache) {
        this._getCache.set(cacheKey, request);
      }
      return request;
    },
    _getUncached(url, params) {
      return new Promise((resolve, reject) => {
        let screen;
        if (url.substr(0, 8) === "screens/") {
          screen = window.exampleScreens.find((s) => s.id == url.substr(8));
        }
        if (url.substr(0, 8) === "screens/" && screen) {
          resolve({ data: screen });
        } else if (url === "screens") {
          resolve({
            data: {
              data: window.exampleScreens
            }
          });
        } else if (url === "/data_sources/1") {
          resolve({
            data: {
              endpoints: {
                list: {}
              }
            }
          });
        } else if (url === "/requests/data_sources/1/resources/list/data") {
          resolve({
            data: {
              response: [
                { value: 1, content: "James" },
                { value: 2, content: "John" },
                { value: 3, content: "Mary" },
                { value: 4, content: "Patricia" }
              ]
            }
          });
        } else if (
          url.startsWith("/requests/data_sources/3/resources/ListAll/data")
        ) {
          // LoopSelectList / Select List Cache fixtures (collection-style DS)
          resolve({
            data: {
              status: 200,
              response: {
                data: [
                  {
                    id: 1,
                    data: { id: 1, name: "Bolivia" },
                    collection_id: 3,
                    title: "1"
                  },
                  {
                    id: 2,
                    data: { id: 2, name: "United States" },
                    collection_id: 3,
                    title: "2"
                  }
                ],
                meta: { count: 2, total: 2 }
              }
            }
          });
        } else if (url === "/data_sources") {
          resolve({
            data: {
              data: [
                {
                  id: 1,
                  name: "Persons",
                  endpoints: {
                    list: {}
                  }
                },
                {
                  id: 3,
                  name: "Countries",
                  endpoints: {
                    ListAll: {}
                  }
                }
              ]
            }
          });
        } else if (url === "users") {
          resolve({
            data: {
              data: exampleUsers
            }
          });
        } else if (url === "groups") {
          resolve({
            data: {
              data: exampleGroups
            }
          });
        } else if (url.substr(0, 6) === "users/") {
          const index = url.substr(6, 1);
          resolve({
            data: exampleUsers[index - 1]
          });
        } else if (url.substr(0, 7) === "groups/") {
          const index = url.substr(7, 1);
          resolve({
            data: exampleGroups[index - 1]
          });
        } else {
          window.axios
            .get(url, params)
            .then((response) => resolve(response))
            .catch((error) => reject(error));
        }
      });
    },
    post(url, body) {
      return new Promise((resolve, reject) => {
        switch (url) {
          case "/requests/data_sources/1":
            resolve({
              data: {
                response: [
                  { value: 1, content: "James" },
                  { value: 2, content: "John" },
                  { value: 3, content: "Mary" },
                  { value: 4, content: "Patricia" }
                ]
              }
            });
            break;
          case "/requests/data_sources/3":
            resolve({
              data: {
                status: 200,
                response: {
                  data: [
                    {
                      id: 1,
                      data: { id: 1, name: "Bolivia" },
                      collection_id: 3,
                      title: "1"
                    },
                    {
                      id: 2,
                      data: { id: 2, name: "United States" },
                      collection_id: 3,
                      title: "2"
                    }
                  ],
                  meta: { count: 2, total: 2 }
                }
              }
            });
            break;
          case "/api/1.0/encrypted_data/encryptText":
            resolve("62abf17e-d1a6-4f68-a382-ed63872d29b0");
            break;
          case "/api/1.0/encrypted_data/decryptText":
            resolve("Secret Value");
            break;
          default:
            window.axios
              .post(url, body)
              .then((response) => resolve(response))
              .catch((error) => reject(error));
        }
      });
    },
    put() {
      return new Promise((resolve) => {
        resolve({
          data: {
            response: []
          }
        });
      });
    },
    delete() {
      return new Promise((resolve) => {
        resolve({
          data: {
            response: []
          }
        });
      });
    }
  },
  EventBus: eventBus,
  confirmModal(title, message, variant, callback) {
    if (window.confirm(`${title}: ${message}`)) {
      callback();
    }
  },
  alert(message, variant) {
    console.log(`${variant}: ${message}`);
  },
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
  watcherMocks(body, response) {
    this.listeners.forEach((listener) => {
      setTimeout(() => {
        listener.callback({
          type: ".ProcessMaker\\Events\\ScriptResponseEvent",
          watcher: body.watcher,
          response
        });
      }, 1000);
    });
  },
  eventMocks(event, response) {
    this.listeners.forEach((listener) => {
      setTimeout(() => {
        listener.callback({
          type: event,
          response
        });
      }, 1000);
    });
  },
  eventMockNext(event, response) {
    this.listeners.forEach((listener) => {
      setTimeout(() => {
        listener.callback(response);
      }, 1000);
    });
  },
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

// Setup axios
window.axios = axios.create({
  adapter: cacheAdapterEnhancer(axios.getAdapter(axios.defaults.adapter), {
    enabledByDefault: window.ProcessMaker.screen.cacheEnabled,
    cacheFlag: "useCache",
    defaultCache: new LRUCache({
      ttl: window.ProcessMaker.screen.cacheTimeout,
      max: 100
    })
  })
});

// Setup api versions
const apiVersionConfig = [
  { version: "1.0", baseURL: "/api/1.0/" },
  { version: "1.1", baseURL: "/api/1.1/" }
];

window.axios.defaults.baseURL = apiVersionConfig[0].baseURL;
window.axios.interceptors.request.use((config) => {
  if (typeof config.url !== "string" || !config.url) {
    throw new Error("Invalid URL in the request configuration");
  }

  apiVersionConfig.forEach(({ version, baseURL }) => {
    const versionPrefix = `/api/${version}/`;
    if (config.url.startsWith(versionPrefix)) {
      // eslint-disable-next-line no-param-reassign
      config.baseURL = baseURL;
      // eslint-disable-next-line no-param-reassign
      config.url = config.url.replace(versionPrefix, "");
    }
  });

  return config;
});

const searchParams = new URLSearchParams(window.location.search);
const scenario = searchParams?.get("scenario");

const RootComponent = scenario && TestComponents[scenario] ? TestComponents[scenario] : App;

if (scenario && !TestComponents[scenario]) {
  // eslint-disable-next-line no-console
  console.error(`Not found tests/components/${scenario}.vue`);
}

const app = createApp(RootComponent);

window.__screenBuilderErrors = [];
app.config.errorHandler = (err, instance, info) => {
  window.__screenBuilderErrors.push({
    message: err?.message || String(err),
    stack: err?.stack || null,
    info,
    component: instance?.$options?.name || instance?.$.type?.name || null
  });
  // eslint-disable-next-line no-console
  console.error("[screen-builder] Vue error:", info, err);
};

app.config.globalProperties.$t = (key) => i18next.t(key) || key;
app.use(store);
// ScreenBuilder already installs vue-form-elements + bootstrap shims
app.use(ScreenBuilder);

app.component("Required", {
  template: '<div class="text-right"><small>* = Required</small></div>'
});

app.component("PmqlInput", {
  props: {
    value: { type: String, default: "" },
    modelValue: { type: String, default: undefined }
  },
  template: "<div>PMQL: {{ modelValue !== undefined ? modelValue : value }}</div>"
});

try {
  window.vueInstance = app.mount("#app");
  window.__screenBuilderApp = app;
} catch (error) {
  window.__screenBuilderMountError = {
    message: error?.message || String(error),
    stack: error?.stack || null
  };
  // eslint-disable-next-line no-console
  console.error("[screen-builder] failed to mount App", error);
}
