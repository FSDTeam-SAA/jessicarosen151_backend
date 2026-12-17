import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default {
    apps: [
      {
        name: 'node-api',
        script: './server.js',
        watch: true,
        env: {
          NODE_ENV: 'development'
        },
        env_production: {
          NODE_ENV: 'production'
        }
      }
    ]
};
