const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// ✅ Hard block any archive folder from bundling
config.resolver.blockList = [
  /app\/archive\/.*/,
  /app\/src\/ai\/archive\/.*/,
  /archive\/.*/
];

module.exports = config;
