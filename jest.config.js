process.env.TZ = "America/Toronto";

module.exports = {
  testEnvironment: "jsdom",
  moduleFileExtensions: ["js", "json", "vue"],
  transform: {
    "^.+\\.vue$": "@vue/vue3-jest",
    "^.+\\.jsx?$": "babel-jest",
    ".+\\.(css|styl|less|sass|scss|svg|png|jpg|ttf|woff|woff2)$":
      "jest-transform-stub"
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "@processmaker/vue-form-elements/dist/vue-form-elements.css":
      "identity-obj-proxy",
    "@processmaker/vue-form-elements$":
      "<rootDir>/../vue-form-elements/src/components/new_index.js",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy"
  },
  testMatch: [
    "**/tests/unit/**/*.spec.(js|jsx|ts|tsx)|**/__tests__/*.(js|jsx|ts|tsx)"
  ],
  transformIgnorePatterns: [
    "node_modules/(?!(@chantouchsek/validatorjs|vuedraggable|maska|@processmaker/vue-form-elements)/)"
  ],
  setupFiles: ["<rootDir>/tests/setup.js"],
  testEnvironmentOptions: {
    url: "http://localhost/",
    customExportConditions: ["node", "node-addons"]
  }
};
