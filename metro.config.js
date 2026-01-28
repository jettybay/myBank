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
config.resolver.unstable_enableSymlinks = true;

module.exports = config;

