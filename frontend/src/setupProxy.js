const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use(
        '/api_v1',
        createProxyMiddleware({
            target: process.env.REACT_APP_API,
            changeOrigin: true,
        })
    );
};
