module.exports = {
  version: "5.0",
  title: "DEMON",
  description: "[NVIDIA ONLY] StreamDiffusion for audio. Realtime music generation and transformation powered by ACE-Step v1.5.",
  icon: "icon.png",
  menu: async (kernel, info) => {
    let appReady = info.exists("app/pyproject.toml") && info.exists("app/demos/realtime_motion_graph_web/run.py")
    let installed = appReady && info.exists("app/.venv")
    let running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      start_compile: info.running("start_compile.js"),
      setup: info.running("setup.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js"),
      link: info.running("link.js"),
      open_app: info.running("open_app.js"),
      open_logs: info.running("open_logs.js"),
      open_models: info.running("open_models.js")
    }
    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    } else if (installed) {
      if (running.start || running.start_compile) {
        const script = running.start ? "start.js" : "start_compile.js"
        let local = info.local(script)
        if (local && local.url) {
          return [{
            default: true,
            icon: "fa-solid fa-rocket",
            text: "Open Web UI",
            href: local.url,
          }, {
            icon: 'fa-solid fa-terminal',
            text: "Terminal",
            href: script,
          }, {
            icon: "fa-solid fa-folder-open",
            text: "Open Models Folder",
            href: "open_models.js",
          }, {
            icon: "fa-solid fa-folder-open",
            text: "Open Logs Folder",
            href: "open_logs.js",
          }]
        } else {
          return [{
            default: true,
            icon: 'fa-solid fa-terminal',
            text: "Terminal",
            href: script,
          }]
        }
      } else if (running.setup) {
        return [{
          default: true,
          icon: 'fa-solid fa-terminal',
          text: "Running Setup",
          href: "setup.js",
        }]
      } else if (running.update) {
        return [{
          default: true,
          icon: 'fa-solid fa-terminal',
          text: "Updating",
          href: "update.js",
        }]
      } else if (running.reset) {
        return [{
          default: true,
          icon: 'fa-solid fa-terminal',
          text: "Resetting",
          href: "reset.js",
        }]
      } else if (running.link) {
        return [{
          default: true,
          icon: 'fa-solid fa-terminal',
          text: "Deduplicating",
          href: "link.js",
        }]
      } else {
        return [{
          default: true,
          icon: "fa-solid fa-power-off",
          text: "Start",
          href: "start.js",
        }, {
          icon: "fa-solid fa-gauge-high",
          text: "<div><strong>Start Compile Mode</strong><div>Fallback when TensorRT engines are unavailable</div></div>",
          href: "start_compile.js",
        }, {
          icon: "fa-solid fa-rocket",
          text: "<div><strong>Setup / Repair</strong><div>Resume model downloads and rebuild missing engines</div></div>",
          href: "setup.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Update",
          href: "update.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Install",
          href: "install.js",
        }, {
          icon: "fa-solid fa-file-zipper",
          text: "<div><strong>Save Disk Space</strong><div>Deduplicate redundant library files</div></div>",
          href: "link.js",
        }, {
          icon: "fa-solid fa-folder-open",
          text: "Open App Folder",
          href: "open_app.js",
        }, {
          icon: "fa-solid fa-folder-open",
          text: "Open Models Folder",
          href: "open_models.js",
        }, {
          icon: "fa-solid fa-folder-open",
          text: "Open Logs Folder",
          href: "open_logs.js",
        }, {
          icon: "fa-regular fa-circle-xmark",
          text: "<div><strong>Reset</strong><div>Revert to pre-install state</div></div>",
          href: "reset.js",
          confirm: "Are you sure you wish to reset the app?"

        }]
      }
    } else {
      const menu = [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
      }, {
        icon: "fa-solid fa-folder-open",
        text: "Open Logs Folder",
        href: "open_logs.js",
      }]
      if (info.exists("app")) {
        menu.push({
          icon: "fa-solid fa-folder-open",
          text: "Open App Folder",
          href: "open_app.js",
        })
      }
      return menu
    }
  }
}
