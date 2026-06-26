const path = require("path")
const cudaLib = path.resolve(__dirname, "..", "..", "bin", "miniconda", "lib")
const env = process.platform === "linux" ? {
  LD_LIBRARY_PATH: [cudaLib, process.env.LD_LIBRARY_PATH].filter(Boolean).join(":")
} : {}

module.exports = async (kernel) => {
  const webPort = await kernel.port()

  return {
    daemon: true,
    run: [
      {
        method: "shell.run",
        params: {
          venv: ".venv",
          env,
          path: "app",
          message: [
            `uv run python -u -m demos.realtime_motion_graph_web.run --host 127.0.0.1 --web-port ${webPort} -- --accel compile`,
          ],
          on: [{
            event: "/>>> Open (http:\\/\\/[0-9.:]+)/",
            done: true
          }]
        }
      },
      {
        method: "local.set",
        params: {
          url: "{{input.event[1]}}"
        }
      }
    ]
  }
}
