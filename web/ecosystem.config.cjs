/**
 * PM2 ecosystem config for CLOX Next.js public website (`web/`).
 *
 * Server root: /var/www/clox/launch
 *
 * Usage on server:
 *   # Staging subdomain (e.g. staging.clox.com.au — noindex enabled, port 5175)
 *   cd /var/www/clox/launch/web
 *   npm ci && NEXT_PUBLIC_NOINDEX=true NEXT_PUBLIC_APP_URL=https://ops.clox.com.au npm run build
 *   pm2 start ecosystem.config.cjs --only clox-web-staging --update-env
 *
 *   # Production cutover (clox.com.au — indexable, port 5173)
 *   cd /var/www/clox/launch/web
 *   npm ci && NEXT_PUBLIC_NOINDEX=false NEXT_PUBLIC_APP_URL=https://ops.clox.com.au npm run build
 *   pm2 start ecosystem.config.cjs --only clox-web-prod --update-env
 *
 *   # Save process list across server reboots
 *   pm2 save
 */

const WEB_CWD = '/var/www/clox/launch/web';
const LOG_DIR = '/var/www/clox/launch/logs';

module.exports = {
  apps: [
    {
      name: 'clox-web-staging',
      cwd: WEB_CWD,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -H 127.0.0.1 -p 5175',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      kill_timeout: 5000,
      merge_logs: true,
      out_file: `${LOG_DIR}/clox-web-staging.out.log`,
      error_file: `${LOG_DIR}/clox-web-staging.err.log`,
      time: true,
      env: {
        NODE_ENV: 'production',
        PORT: 5175,
        HOSTNAME: '127.0.0.1',
        SITE_URL: 'https://staging.clox.com.au',
        NEXT_PUBLIC_NOINDEX: 'true',
        STAGING_NOINDEX: 'true',
        NEXT_PUBLIC_APP_URL: 'https://ops.clox.com.au',
        API_BASE_URL: 'https://api.clox.com.au/v1',
      },
    },
    {
      name: 'clox-web-prod',
      cwd: WEB_CWD,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -H 127.0.0.1 -p 5173',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      kill_timeout: 5000,
      merge_logs: true,
      out_file: `${LOG_DIR}/clox-web-prod.out.log`,
      error_file: `${LOG_DIR}/clox-web-prod.err.log`,
      time: true,
      env: {
        NODE_ENV: 'production',
        PORT: 5173,
        HOSTNAME: '127.0.0.1',
        SITE_URL: 'https://clox.com.au',
        NEXT_PUBLIC_NOINDEX: 'false',
        STAGING_NOINDEX: 'false',
        NEXT_PUBLIC_APP_URL: 'https://ops.clox.com.au',
        API_BASE_URL: 'https://api.clox.com.au/v1',
      },
    },
  ],
};
