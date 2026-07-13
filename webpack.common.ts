import * as webpack from "webpack";

declare const __dirname: string;

const config: webpack.Configuration = {
  entry: {
    "granite.sb-custom-widget-achievers": "./src/index.tsx", // 👈 Ensure this has the 'x'
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /.*\/node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              "@babel/preset-env",
              "@babel/preset-react",
              "@babel/preset-typescript",
            ],
          },
        },
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  output: {
    filename: "[name].js",
    path: __dirname + "/dist",
  },
};

export default config;
