/* istanbul ignore file */
import axios from "axios";
import { has, get } from "lodash";
import { cacheAdapterEnhancer } from "axios-extensions";
import { LRUCache } from "lru-cache";
import i18next from "i18next";

const FIVE_MINUTES = 1000 * 60 * 5;

function normalizeDataSourceId(dataSourceId) {
  const match =
    typeof dataSourceId === "string"
      ? dataSourceId.match(/^data_source-(\d+)$/)
      : null;

  return match ? match[1] : dataSourceId;
}

export default {
  screensCache: [],
  cachedScreenPromises: [],

  install(app) {
    app.config.globalProperties.$dataProvider = this;
  },
  apiInstance() {
    // Use the real apiClient
    if (has(window, "ProcessMaker.apiClient") && !window.ProcessMaker.isStub) {
      return window.ProcessMaker.apiClient;
    }

    // Allow standalone app to use a real api if token and baseURL are present
    if (this.token()) {
      axios.defaults.baseURL = this.baseURL();
      axios.defaults.headers.common = {
        Authorization: `Bearer ${this.token()}`
      };
      axios.defaults.adapter = cacheAdapterEnhancer(axios.defaults.adapter, {
        enabledByDefault: window.ProcessMaker.screen.cacheEnabled,
        cacheFlag: "useCache",
        defaultCache: new LRUCache({
          ttl: window.ProcessMaker.screen.cacheTimeout,
          max: 100
        })
      });
      return axios;
    }

    // If the apiClient is a stub, use it for running tests
    if (has(window, "ProcessMaker.apiClient") && window.ProcessMaker.isStub) {
      return window.ProcessMaker.apiClient;
    }

    // For anything else, use a dummy api client
    return {
      get() {
        return Promise.resolve({
          data: {
            data: []
          }
        });
      }
    };
  },
  get(...args) {
    return this.apiInstance().get(...args);
  },
  post(...args) {
    return this.apiInstance().post(...args);
  },
  delete(...args) {
    return this.apiInstance().delete(...args);
  },
  token() {
    return localStorage.getItem("token");
  },
  baseURL() {
    return localStorage.getItem("baseURL");
  },

  // Methods below are used in the components

  async getTasks(params) {
    const endpoint = get(
      window,
      "PM4ConfigOverrides.getTasksEndpoint",
      "/api/1.1/tasks"
    );
    const promises = [];
    const hasIncludeScreen = params.match(/include=.*,screen,/);
    const hasIncludeNested = params.match(/include=.*,nested,/);

    // Extract screen_version from params.
    const screenVersionMatch = params.match(/screen_version=([^&]+)/);
    const screenVersion = screenVersionMatch ? screenVersionMatch[1] : null;

    // remove params ?...
    promises.push(
      this.get(endpoint + params.replace(/,screen,|,nested,/g, ","))
    );
    // Get the screen from a separated cached endpoint
    if (hasIncludeScreen) {
      let screenEndpoint = `${(endpoint + params).replace(
        /\?.+$/,
        ""
      )}/screen?include=screen${hasIncludeNested ? ",nested" : ""}`;

      // Append screen_version only if screenVersion is not empty.
      if (screenVersion) {
        screenEndpoint += `&screen_version=${screenVersion}`;
      }

      promises.push(this.get(screenEndpoint));
    }
    // Await for both promises to resolve
    const [taskData, taskScreen] = await Promise.all(promises);
    const response = taskData;
    if (taskScreen) {
      response.data.screen = taskScreen.data;
    }
    if (response.data.screen && response.data.screen.nested) {
      this.addNestedScreenCache(response.data.screen.nested);
    }
    return response;
  },
  addNestedScreenCache(nested) {
    nested.forEach((screen) => {
      if (screen.screen_id) {
        // It's from a screen version, so reference it by it's parent id
        screen.id = screen.screen_id;
      }
      const index = this.screensCache.findIndex((s) => s.id === screen.id);
      if (index > -1) {
        this.screensCache.splice(index, 1, screen);
      } else {
        this.screensCache.push(screen);
      }
    });
  },
  getScreen(id, query = "") {
    if (!id) {
      return null;
    }

    const cachedPromise = this.cachedScreenPromises.find(
      (item) => item.id === id && item.query === query
    );
    if (cachedPromise) {
      return cachedPromise.screenPromise;
    }

    const endpoint = get(
      window,
      "PM4ConfigOverrides.getScreenEndpoint",
      "/screens"
    );

    const screensCacheHit = this.screensCache.find(
      (screen) => screen.id === id
    );
    if (screensCacheHit) {
      return Promise.resolve({ data: screensCacheHit });
    }

    const screenPromise = new Promise((resolve, reject) => {
      let fullQuery = query || "";
      const authQuery = this.authQueryString();
      if (authQuery && !fullQuery.includes("request_id=")) {
        const authParams = authQuery.startsWith("?") ? authQuery.slice(1) : authQuery;
        if (fullQuery) {
          fullQuery += `${fullQuery.includes("?") ? "&" : "?"}${authParams}`;
        } else {
          fullQuery = `?${authParams}`;
        }
      }

      this.get(`${endpoint}/${id}${fullQuery}`)
        .then((response) => {
          if (response.data.nested) {
            this.addNestedScreenCache(response.data.nested);
          }
          resolve(response);
        })
        .catch((response) => reject(response));
    });
    this.cachedScreenPromises.push({ id, query, screenPromise });
    return screenPromise;
  },

  flushScreenCache() {
    this.cachedScreenPromises.splice(0, this.cachedScreenPromises.length);
    // Standalone stub GET cache (Select List Cache tests)
    const stubCache = window.ProcessMaker?.apiClient?._getCache;
    if (stubCache?.clear) {
      stubCache.clear();
    }
  },

  postScript(id, params, options = {}) {
    const endpoint = get(
      window,
      "PM4ConfigOverrides.postScriptEndpoint",
      "/scripts/execute/{id}"
    );

    return this.post(
      endpoint.replace("{id}", id) + this.authQueryString(),
      params,
      options
    );
  },

  postDataSource(dataSourceId, requestId, params) {
    const normalizedDataSourceId = normalizeDataSourceId(dataSourceId);
    let url;
    if (requestId) {
      url = `/requests/${requestId}/data_sources/${normalizedDataSourceId}`;
    } else {
      url = `/requests/data_sources/${normalizedDataSourceId}`;
    }
    url += this.authQueryString();

    return this.post(url, params, { timeout: 0 });
  },

  /**
   * Gets data source service
   * @param {number|null} dataSourceId
   * @param {object} params
   * @returns {object}
   */
  getDataSource(dataSourceId, params, nonce = null) {
    const normalizedDataSourceId = normalizeDataSourceId(dataSourceId);
    // keep backwards compatibility
    if (
      !params.cache &&
      !window.ProcessMaker.screen.cacheEnabled &&
      !window.ProcessMaker.screen.cacheTimeout
    ) {
      return this.postDataSource(dataSourceId, null, params).then((r) => [
        r,
        nonce
      ]);
    }
    let url =
      `/requests/data_sources/${normalizedDataSourceId}` +
      `/resources/${params.config.endpoint}/data`;
    url += this.authQueryString();
    return this.get(url, {
      useCache: window.ProcessMaker.screen.cacheEnabled,
      cache: params.cache,
      params: {
        pmds_config: JSON.stringify(params.config),
        pmds_data: JSON.stringify(params.data)
      }
    }).then((response) => {
      return [response, nonce];
    });
  },

  authQueryString() {
    const authParams = get(window, "PM4ConfigOverrides.authParams", null);

    let query = "";
    if (authParams) {
      query = `?${new URLSearchParams(authParams).toString()}`;
    }
    return query;
  },

  deleteFile(id, token = null) {
    let url = `files/${id}`;

    const queryParams = {
      token
    };

    const taskId = get(window, '_current_task_id', 0);

    if (taskId) {
      queryParams.task_id = taskId;
    }

    return this.delete(url, { params: queryParams });
  },

  download(url) {
    return this.apiInstance().get(url, { responseType: "blob" });
  },

  getCollections() {
    return this.get("/collections?per_page=1000").catch((error) => {
      if (error.response && error.response.status === 404) {
        throw new Error(i18next.t("Collections package not installed"));
      }
      throw error;
    });
  },

  getCollectionFields(collectionId) {
    return this.get(`/collections/${collectionId}/columns?per_page=1000`).catch(
      (error) => {
        if (error.response && error.response.status === 404) {
          throw new Error(i18next.t("Collection id not found"));
        }
        throw error;
      }
    );
  },

  getCollectionRecords(collectionId, options, nonce = null) {
    options.useCache = window.ProcessMaker?.screen?.cacheEnabled;

    return this.get(
      `/collections/${collectionId}/records${this.authQueryString()}`,
      options
    )
      .then((response) => {
        const data = response ? response.data : null;
        if (!data) {
          throw new Error(i18next.t("No data returned"));
        }
        return [data, nonce];
      })
      .catch((error) => {
        if (error.response && error.response.status === 404) {
          const data = { data: [] };
          return [data, nonce];
        }
        throw error;
      });
  },

  getCollectionRecordsList(collectionId, options = null) {

    return this.get(
      `/collections/${collectionId}/records${this.authQueryString()}`,
      options
    )
      .then((response) => {
        const data = response ? response.data : null;
        if (!data) {
          throw new Error(i18next.t("No data returned"));
        }
        return data;
      })
      .catch((error) => {
        if (error.response && error.response.status === 404) {
          const data = { data: [] };
          return [data];
        }
        throw error;
      });
  },

  getCollectionRecordsView(collectionId, recordId) {
    return this.get(
      `/collections/${collectionId}/records/${recordId}`
    )
      .then((response) => {
        const data = response ? response.data : null;
        if (!data) {
          throw new Error(i18next.t("No data returned"));
        }
        return data;
      })
      .catch((error) => {
        if (error.response && error.response.status === 404) {
          const data = { data: [] };
          return data;
        }
        throw error;
      });
  }
};
