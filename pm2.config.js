const path = require("path");

module.exports = {
  apps: [
    {
      name: "notebook-website",
      cwd: path.resolve(__dirname, "packages/website"),
      script: "src/index.js", // Update this if packages/website/package.json uses a different file
      windowsHide: true,
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};

//pm2 delete all
//pm2 start pm2.config.js