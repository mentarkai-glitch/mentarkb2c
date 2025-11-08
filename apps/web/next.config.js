const { withTM } = require('next-transpile-modules')([
  '@mentark/ui',
  '@mentark/lib',
  '@mentark/hooks',
  '@mentark/config',
]);

module.exports = withTM({
  reactStrictMode: true,
  experimental: { appDir: true },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    };
    return config;
  },
});
