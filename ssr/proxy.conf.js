module.exports = {
  // context - is similar to the option for [http-proxy-middleware](https://github.com/chimurai/http-proxy-middleware#context-matching)
  context: ['/api_v1'],
  target: process.env.API || 'http://localhost:5000',
  // other `http-proxy-middleware` options
  changeOrigin: true,
};
