# Fiction v1

Fiction v1 uses a robot's current depth views, a clean RGB reference and a scene description to reconstruct the RGB input for a frozen policy. The project page presents the three-camera pipeline, rollout videos and per-task results for the RoboTwin 2.0 evaluation.

[Open the project page](https://embodiedcity.github.io/WAP/)

## Release

- [Model checkpoint](https://huggingface.co/EmbodiedCity/WAP) — Fiction v1 at training step 2,000, with BF16 weights in 16 Safetensors shards.
- [Training and evaluation data](https://huggingface.co/datasets/EmbodiedCity/WAP) — RoboTwin depth-to-RGB examples with reference frames.
- [Inference code](https://github.com/EmbodiedCity/WAP.code) — code and instructions for running the released model.

## Preview locally

From the repository root, run the following command and open [the local preview](http://localhost:8000/).

```sh
python -m http.server 8000
```

The site uses static HTML, CSS and JavaScript. Its figures, videos and evaluation data are bundled in `assets/` and `data/`. The GitHub Pages workflow deploys the site when changes are pushed to `main`.
