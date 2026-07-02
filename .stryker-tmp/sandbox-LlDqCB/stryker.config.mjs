/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
// @ts-nocheck

export default {
  mutate: [
    "server.js",
    "public/**/*.js",

    "!tests/**",
    "!node_modules/**",
    "!**/*.spec.ts",
    "!**/*.test.ts"
  ],

  testRunner: "command",

  commandRunner: {
    command: "npm run test:e2e:mutation"
  },

  coverageAnalysis: "off",

  reporters: ["html", "clear-text", "progress"],

  concurrency: 1,

  timeoutMS: 60000,

  thresholds: {
    high: 80,
    low: 60,
    break: null
  }
};