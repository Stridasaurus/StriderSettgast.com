---
title: "Global Magnetometer Network Coherogram"
description: "An interactive tool for exploring ULF (Pc3–Pc5) coherence across ground-magnetometer stations. It computes windowed Welch coherence from independent station series such as USGS or SuperMAG data and visualizes network structure against statistical significance thresholds."
status: completed
anchor: magnetometer-network-coherogram
links:
  - label: Live demo
    href: "https://stridasaurus.github.io/magnetometer-coherogram/"
  - label: Repository
    href: "https://github.com/Stridasaurus/magnetometer-coherogram"
tags: ["Signal processing", "Geomagnetism", "Cross-coherence"]
---

A browser-based coherogram for ground-based magnetometer networks. It ingests
per-station time series, band-limits to the resolvable ULF range, estimates
windowed cross-coherence between station pairs, and visualizes coherent
structure alongside a statistical significance threshold.
