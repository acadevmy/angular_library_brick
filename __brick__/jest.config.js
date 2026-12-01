const { createEsmPreset } = require("jest-preset-angular/presets");

module.exports = {
  ...createEsmPreset({ tsconfig: "<rootDir>/tsconfig.lib.spec.json" }),
  testMatch: ["<rootDir>/src/**/*.(spec|jest).ts"],
  setupFilesAfterEnv: ["<rootDir>/src/setup-jest.ts"],
  moduleNameMapper: {
    "^rxjs(/operators$)?$":
      "<rootDir>/node_modules/rxjs/dist/bundles/rxjs.umd.js",
    tslib: "<rootDir>/node_modules/tslib/tslib.es6.mjs",
  },
};
