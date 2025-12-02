export default {
  expo: {
    name: "COOKIE_OS_MOBILE",
    slug: "COOKIE_OS_MOBILE",
    scheme: "cookieosmobile",
    version: "1.0.0",
    orientation: "portrait",
    entryPoint: "./App.tsx",

    ios: {
      bundleIdentifier: "com.cookieai.cookieosmobile"
    },

    android: {
      package: "com.cookieai.cookieosmobile"
    },

    plugins: ["expo-router"],

    experiments: {
      typedRoutes: true,
      reactCompiler: true
    }
  }
};

