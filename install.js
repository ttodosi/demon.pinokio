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
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/daydreamlive/DEMON app",
        ]
      }
    },
    {
      when: "{{exists('app/.git') && !exists('app/pyproject.toml')}}",
      method: "shell.run",
      params: {
        message: [
          "git -C app fetch --depth 1 origin main",
          "git -C app checkout -B main origin/main"
        ]
      }
    },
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
        title: "Installation completed",
        description: "Click Start in the left menu to launch DEMON."
      }
    },
  ]
}
