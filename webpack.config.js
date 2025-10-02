const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;

module.exports = {
  entry: "./src/index.tsx",
  mode: "development",
  devServer: {
    port: 3002,
    historyApiFallback: true,
      headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization"
  }
  },
  output: {
    publicPath: "auto",
    clean: true,
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  module: {
    rules: [{ test: /\.tsx?$/, exclude: /node_modules/, use: "ts-loader" },   {
        test: /\.svg$/i,
        type: "asset/resource",
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        type: "asset/resource",
      },],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "bookingApp",
      filename: "remoteEntry.js",
            remotes: {
  host: `promise new Promise(resolve => {
    const remoteUrl = "http://localhost:3000/remoteEntry.js";
    const script = document.createElement("script");
    script.src = remoteUrl;
    script.type = "text/javascript";
    script.async = true;

    script.onload = () => {
      // @ts-ignore
      resolve(window.host);
    };

    script.onerror = () => {
      console.warn("⚠️ Host remote not available, running standalone");

      // Provide a fake remote container instead of rejecting
      const fallback = {
        get: (module) => {
          console.warn(\`[MF] Tried to load remote module: \${module}, but host is unavailable.\`);
          return () => Promise.resolve(() => {
            throw new Error(\`Remote module "\${module}" is not available in standalone mode.\`);
          });
        },
        init: () => {}
      };

      resolve(fallback);
    };

    document.head.appendChild(script);
  })`
},
      exposes: {
        "./BookingList": "./src/pages/BookingList",
        "./BookingForm": "./src/pages/BookingForm",
         "./pluginMeta": "./src/pluginMeta",
         "./bookingReducer": "./src/bookingSlice", 
         
      },
      shared: {
        react: { singleton: true, requiredVersion: deps.react },
        "react-dom": { singleton: true, requiredVersion: deps["react-dom"] },
        "react-redux": { singleton: true, requiredVersion: deps["react-redux"] },
        "@reduxjs/toolkit": { singleton: true, requiredVersion: deps["@reduxjs/toolkit"] },
      },
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
};
