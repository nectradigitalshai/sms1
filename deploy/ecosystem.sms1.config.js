module.exports = {
  apps: [
    {
      name: 'superbond-sms1-backend',
      cwd: '/var/www/sms1/backend',
      script: 'src/server.js',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        BIND_HOST: '127.0.0.1',
        TZ: 'Asia/Kolkata',
      },
      out_file: '/var/log/superbond-sms1/out.log',
      error_file: '/var/log/superbond-sms1/error.log',
      merge_logs: true,
      time: true,
    },
  ],
};
