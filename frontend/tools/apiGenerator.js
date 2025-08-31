const { codegen } = require('swagger-axios-codegen');

codegen({
    remoteUrl: 'http://localhost:8000/openapi.json',
    outputDir: '../src/core/api',
    useStaticMethod: true,
    fileName: 'ApiService.ts',
});
