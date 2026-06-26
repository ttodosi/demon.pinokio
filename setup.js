const path = require("path")
const cudaLib = path.resolve(__dirname, "..", "..", "bin", "miniconda", "lib")
const env = process.platform === "linux" ? {
  LD_LIBRARY_PATH: [cudaLib, process.env.LD_LIBRARY_PATH].filter(Boolean).join(":")
} : {}

module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    {
      method: "shell.run",
      params: {
        venv: "app/.venv",
        env,
        message: [
          "uv --directory app sync",
          "uv --directory app run demon-setup"
        ]
      }
    },
    {
      method: "input",
      params: {
        title: "Setup completed",
        description: "Click Start to launch DEMON."
      }
    },
  ]
}
