export default {
  preset: "ts-jest/presets/default-esm",
  // Sources import each other as Node does once compiled (./X.js), whereas jest reads X.ts
  moduleNameMapper: {"^(\\.{1,2}/.*)\\.js$": "$1"},
  testEnvironment: "node",
  modulePathIgnorePatterns: ["dist\/.*"]
}
