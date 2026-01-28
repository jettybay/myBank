module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@': './',
          },
          extensions: [
            '.ios.tsx',
            '.android.tsx',
            '.ts',
            '.tsx',
            '.jsx',
            '.js',
            '.json',
          ],
        },
      ],
      // This plugin is required for Reanimated and must be listed last.
      'react-native-reanimated/plugin',
    ],
  };
};
