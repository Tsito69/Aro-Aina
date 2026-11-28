const os = require("os");

function getLocalIpAdresse() {
  const interfaces = os.networkInterfaces();
  for (const name in interfaces) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "127.0.0.1";
}

module.exports = {
  ip: getLocalIpAdresse(),
  port: 3000,
  backendUrl: `http://${getLocalIpAdresse()}:3000`,
};
