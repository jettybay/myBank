// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Add the @/* alias for path resolution in Metro
config.resolver.sourceExts = [...config.resolver.sourceExts, 'mjs'];

// Configure Metro to resolve the @/ alias
const extraNodeModules = {
  '@': path.resolve(__dirname),
};

config.resolver.unstable_extraNodeModules = extraNodeModules;

// Fix for pnpm symlinks
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
];

// Explicitly map packages that have subpath imports
const mappedModules = [
  'abort-controller',
  'query-string',
  'react-is',
  '@react-native/normalize-colors',
];

mappedModules.forEach((mod) => {
  config.resolver.unstable_extraNodeModules[mod] = path.join(
    __dirname,
    'node_modules/.pnpm',
    mod + '*'
  );
});

module.exports = config;

