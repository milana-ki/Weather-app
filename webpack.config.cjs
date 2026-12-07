const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv=require("dotenv-webpack");
const CopyWebpackPlugin=require("copy-webpack-plugin");

module.exports = {
    mode: "development",

    entry: "./src/index.js",

    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: "./index.html",
            favicon: "./images/favicon.png",
        }),
        new Dotenv(),
        new CopyWebpackPlugin({
            patterns: [
                { from: "images", to: "images" },
            ],
        }),
    ],

    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
        ],
    },
};