---
layout: page
page_class: post-article
permalink: /research/seismic-inversion-ml/
title: "Seismic Inversion ML"
eyebrow: "Research software"
description: "Classical, learned and hybrid methods for 2D acoustic inversion"
seo_description: "A Python toolkit compares classical, learned and hybrid seismic inversion. Synthetic experiments reveal when a closer waveform fit can hide a poorer model at depth."
image: /assets/images/seismic-inversion-ml-transfer.png
image_width: 1995
image_height: 1102
image_alt: "Known curved and faulted layers compared with three velocity reconstructions."
---

How accurately can we recover underground wave speeds from seismic recordings? Receivers measure changes in pressure as waves pass, and those traces depend on the wave speeds along their paths. I built Seismic Inversion ML, a Python toolkit, to compare three ways of recovering those speeds. With synthetic data, we know the model that produced each recording, so we can measure how closely a reconstruction matches it, including at depth.

## Three ways to reconstruct the same ground

Classical full-waveform inversion starts with a trial velocity model, simulates the waves and adjusts the model to bring the simulated traces closer to the observations. A learned approach uses a neural network trained on pairs of recordings and known velocity maps to predict a map directly. The hybrid approach takes that prediction as its starting point and refines it with the wave simulator. Comparing all three on the same recordings lets us see what the refinement adds.

## What happens when the layers bend?

I trained the network on 2,000 examples with flat layers. On four unseen models with curved layers from the OpenFWI benchmark, I compared each network prediction with its refined version. Averaged across the four models and three training seeds, the relative error in the late part of the recording fell from **75% to 38%** after refinement. Over the deepest third of the model, the average error in wave speed rose from **360 to 399 m/s**. On these examples, the refined models produced closer traces even as their deep velocities moved farther from the known values. [Benchmark results and case-level measurements](https://github.com/abdgafartunde/seismic-inversion-ml/blob/v0.1.0/docs/BENCHMARKS.md)

<figure class="research-visual">
  <img src="{{ page.image | relative_url }}" width="1995" height="1102" alt="For curved layers in the top row and faulted layers in the bottom row, the neural prediction retains nearly horizontal boundaries. Classical and hybrid inversion recover some of the bending and offset.">
  <figcaption>Two separate synthetic examples make the shapes easier to compare. From left to right, each row shows the known velocity model, classical inversion, the network prediction and hybrid refinement. Colour gives wave speed in m/s. <a href="{{ page.image | relative_url }}">Open the full-size figure</a>.</figcaption>
</figure>

## Try a reconstruction

The CPU tutorial generates its own recordings and a model with a buried high-velocity anomaly. You can compare the known model with reconstructions made by fitting a single frequency band or adding higher frequencies in stages. The output includes the velocity errors and a plot of the recorded and simulated traces. [Run the CPU tutorial](https://github.com/abdgafartunde/seismic-inversion-ml/tree/v0.1.0/examples) · [Download version 0.1.0](https://github.com/abdgafartunde/seismic-inversion-ml/releases/tag/v0.1.0)

For the connection to geophysical surveys in Nigeria, see [Seismic Inversion and the Mathematics of Oil Exploration in Africa]({% post_url 2026-11-16-seismic-inversion-africa %}).

## Cite the software

Abd'gafar Tunde Tiamiyu (2026). *Seismic Inversion ML* (version 0.1.0). Zenodo. [DOI 10.5281/zenodo.24755914](https://doi.org/10.5281/zenodo.24755914)
