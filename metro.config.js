// metro.config.js
// Tells Metro / expo-router to ignore *.test.* and test setup files.
// These files are processed by Vitest only, and importing them inside the
// Expo bundle breaks because Vitest's runtime is not available there.
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

const blockList = [
  /\.\/node_modules\/.*\/node_modules\/react-native\/.*/,
];

config.resolver.blockList = [
  ...(config.resolver?.blockList ?? []),
  /.*\/__tests__\/.*/,
  /.*\.(test|spec)\.(ts|tsx|js|jsx)$/,
];

// Make Metro also ignore test setup files referenced by vitest config.
config.resolver.disableHierarchicalLookup = false;

module.exports = config;
