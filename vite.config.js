import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import monacoEditorPlugin from "vite-plugin-monaco-editor";
import { resolve } from "path";
import { viteCommonjs } from "@originjs/vite-plugin-commonjs";
import istanbulPlugin from "vite-plugin-istanbul";

const libraryName = "VueFormBuilder";
const monacoLanguages = ["editorWorkerService", "typescript", "css", "json"];
const vfeRoot = resolve(__dirname, "../vue-form-elements");

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    "process.env": {},
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
  },
  plugins: [
    vue(),
    // https://github.com/vdesjs/vite-plugin-monaco-editor/issues/21
    monacoEditorPlugin({ languageWorkers: monacoLanguages }),
    viteCommonjs(),
    istanbulPlugin({
      include: "src/**",
      exclude: ["node_modules", "test/"],
      extension: [".js", ".ts", ".vue"],
      requireEnv: true
    })
  ],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: resolve(__dirname, "src")
      },
      {
        find: "vue",
        replacement: "vue/dist/vue.esm-bundler.js"
      },
      {
        find: "@processmaker/vue-form-elements/dist/vue-form-elements.css",
        replacement: resolve(vfeRoot, "src/styles/index.scss")
      },
      {
        find: "@processmaker/vue-form-elements",
        replacement: resolve(vfeRoot, "src/components/new_index.js")
      },
      {
        find: "axios/lib",
        replacement: resolve(__dirname, "node_modules/axios/lib")
      }
    ],
    extensions: [".mjs", ".js", ".vue", ".json"]
  },
  optimizeDeps: {
    include: ["vue", "vuex", "lodash", "moment", "moment-timezone"]
  },
  build: {
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, "src/components/index.js"),
      name: libraryName,
      fileName: (format) => `vue-form-builder.${format}.js`
    },
    rollupOptions: {
      external: [
        "vue",
        "vuex",
        "moment",
        "moment-timezone",
        "lodash",
        "@processmaker/vue-form-elements",
        "monaco-editor",
        "SharedComponents"
      ],
      output: {
        exports: "named",
        assetFileNames: `vue-form-builder.[ext]`,
        globals: {
          vue: "Vue",
          vuex: "Vuex",
          moment: "moment",
          "moment-timezone": "moment-timezone",
          lodash: "lodash",
          "@processmaker/vue-form-elements": "VueFormElements",
          SharedComponents: "SharedComponents"
        }
      }
    }
  },
  server: {
    host: "127.0.0.1",
    hmr: process.env.CI ? false : undefined,
    watch: {
      ignored: ["**/coverage/**", "**/.nyc-output/**"]
    },
    fs: {
      allow: [resolve(__dirname, "..")]
    }
  }
});
