import common from "./webpack.common";
import { merge } from "webpack-merge";
import * as webpack from "webpack";

const config: webpack.Configuration = merge(common, {
  mode: "production",
});

export default config;
