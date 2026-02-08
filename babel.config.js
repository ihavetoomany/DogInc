module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for react-native-reanimated v4.2+
      // The worklets plugin must be listed last
      'react-native-worklets/plugin',
    ],
  };
};
