const path = require("path")
const os = require("os")

module.exports = {
  run: [{
    method: "fs.open",
    params: {
      path: process.env.ACESTEP_MODELS_DIR || path.join(os.homedir(), ".daydream-scope", "models", "demon")
    }
  }]
}
