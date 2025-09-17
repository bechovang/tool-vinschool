const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development', // Chuyển sang 'production' khi build cuối cùng
  devtool: 'cheap-module-source-map', // Giúp debug dễ dàng hơn

  entry: {
    // Mỗi file ts cần chạy độc lập sẽ là một entry point
    popup: path.resolve(__dirname, 'src', 'popup', 'popup.ts'),
    // Chúng ta sẽ thêm content.ts và background.ts ở các phase sau
  },

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js', // Tên file output sẽ là [tên entry].js (vd: popup.js)
  },

  resolve: {
    extensions: ['.ts', '.js'], // Webpack sẽ tự tìm các file có đuôi này
  },

  module: {
    rules: [
      {
        test: /\.ts$/, // Áp dụng cho tất cả file .ts
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },

  plugins: [
    // Sao chép các file tĩnh từ thư mục public sang thư mục dist
    new CopyPlugin({
      patterns: [
        { from: 'public/manifest.json', to: '.' },
        { from: 'public/icons', to: 'icons' },
      ],
    }),
    // Tự động tạo popup.html trong dist và chèn script
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'src', 'popup', 'popup.html'),
      filename: 'popup/popup.html',
      chunks: ['popup'], // Chỉ chèn script từ entry point 'popup'
    }),
  ],
};