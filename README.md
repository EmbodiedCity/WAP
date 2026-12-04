<p align="center">
  <img src="https://raw.githubusercontent.com/EmbodiedCity/WAP.code/main/docs/assets/teaser.png" alt="A cloth-folding example shows how WAP rewrites observations under changes in lighting, color, noise and background for a frozen robot policy" width="100%">
</p>

<h1 align="center">World-as-Prompt (WAP)</h1>

<p align="center"><b>Rewriting Robot Observations for Robust Policy Execution</b></p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.03472v2"><img src="https://img.shields.io/badge/arXiv-2612.03472v2-b31b1b" alt="arXiv:2612.03472v2"></a>
  <a href="https://embodiedcity.github.io/WAP/"><img src="https://img.shields.io/badge/Project-Page-blue" alt="Project page"></a>
  <a href="https://github.com/EmbodiedCity/WAP.code"><img src="https://img.shields.io/badge/Code-GitHub-181717" alt="Code on GitHub"></a>
  <a href="https://huggingface.co/EmbodiedCity/WAP"><img src="https://img.shields.io/badge/Model-Hugging%20Face-ffd21e" alt="Model on Hugging Face"></a>
  <a href="https://huggingface.co/datasets/EmbodiedCity/WAP"><img src="https://img.shields.io/badge/Dataset-Hugging%20Face-ffd21e" alt="Dataset on Hugging Face"></a>
</p>

WAP combines a robot’s current depth views with a clean RGB reference and a scene description to reconstruct the observations a frozen policy was trained to act on. The project page shows closed-loop videos and results on a real robot, RoboTwin2.0 and LIBERO-Plus.

## Release

| Resource | What you can find |
| --- | --- |
| [Project page](https://embodiedcity.github.io/WAP/) | Browse rollout videos and compare results by task. |
| [Inference code](https://github.com/EmbodiedCity/WAP.code) | Render a three-camera observation from the bundled example or your own inputs. |
| [Model checkpoint](https://huggingface.co/EmbodiedCity/WAP) | Download the step-2,000 BF16 weights, tokenizer and configuration. |
| [RoboTwin dataset](https://huggingface.co/datasets/EmbodiedCity/WAP) | Load the pretokenized training and held-out examples with six reference pairings per target. |

## Preview locally

From the repository root, run the following command and open [the local preview](http://localhost:8000/).

```sh
python -m http.server 8000
```

The site uses static HTML, CSS and JavaScript. Its figures, videos and evaluation data are bundled in `assets/` and `data/`. The GitHub Pages workflow deploys the site when changes are pushed to `main`.

## Citation

```bibtex
@misc{fang2026worldasprompt,
  title  = {{World-as-Prompt}: Rewriting Robot Observations for Robust Policy Execution},
  author = {Fang, Jianjie and Wang, Ziyou and Zheng, Yichun and
            Wang, Zhaolu and Tang, Rongze and Xu, Jiacheng and
            Liu, Xvyuan and Gao, Chen and Wu, Wei and
            Chen, Xinlei and Li, Yong},
  year   = {2026},
  eprint = {2612.03472},
  archivePrefix = {arXiv},
  primaryClass = {cs.AI},
  url = {https://arxiv.org/abs/2612.03472v2}
}
```
