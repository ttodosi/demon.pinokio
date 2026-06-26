# DEMON

A Pinokio launcher for https://github.com/daydreamlive/DEMON.

DEMON is a GPU-accelerated streaming diffusion engine for realtime music generation and transformation, built on ACE-Step v1.5.

## Platform Note

This Pinokio launcher is currently set up for Linux use. The scripts add Linux CUDA runtime library paths for TensorRT/Polygraphy and have been tested against Pinokio's Linux environment.

## Usage

1. Click **Install**. This clones DEMON into `app/`, runs `uv sync`, downloads the required ACE-Step v1.5 assets, and builds the minimal TensorRT engine set with `uv run demon-setup`.
2. Click **Start**. The launcher starts the realtime motion graph web demo on `127.0.0.1` and opens the captured local Web UI URL.
3. Use **Start Compile Mode** if TensorRT engines are not available yet. This is slower and has a long first warmup, but it can launch without TensorRT engines.
4. Click **Setup / Repair** to re-run `uv sync` and `uv run demon-setup`. DEMON setup is idempotent, so this resumes interrupted downloads and rebuilds missing engines.
5. Click **Open App Folder**, **Open Models Folder**, or **Open Logs Folder** to inspect the checkout, downloaded model assets, or launcher logs.
6. Click **Save Disk Space** to deduplicate redundant virtual environment files.
7. Click **Reset** to remove the cloned app and installed environment so the next install starts fresh.
8. Click **Update** to pull updates for the launcher and cloned DEMON app.

DEMON requires an NVIDIA GPU and enough free disk for the model downloads and TensorRT engines. Model assets are managed by DEMON under `~/.daydream-scope/models/demon/` unless `ACESTEP_MODELS_DIR` is set.

## API

The realtime web demo exposes HTTP and WebSocket endpoints through its local server. Once the app is running, use the opened Web UI URL as the base URL.

### JavaScript

```js
const baseUrl = "http://127.0.0.1:6660"; // replace with the opened Web UI URL
const knobs = await fetch(`${baseUrl}/api/knobs`).then((res) => res.json());
console.log(knobs);
```

### Python

```python
import requests

base_url = "http://127.0.0.1:6660"  # replace with the opened Web UI URL
knobs = requests.get(f"{base_url}/api/knobs", timeout=30).json()
print(knobs)
```

### Curl

```bash
curl http://127.0.0.1:6660/api/knobs
```
