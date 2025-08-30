module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Ignore warnings about MediaPipe source maps
      webpackConfig.ignoreWarnings = [
        /Failed to parse source map from '.*@mediapipe.*'/,
        /Failed to parse source map from '.*vision_bundle_mjs\.js\.map'/,
      ];

      return webpackConfig;
    },
  },
};
