---
slug: choosing-a-translation-model
title: Picking a translation model with real payloads
project: V2V
summary: Three candidate models tested on eleven real requests from the product. gpt-oss-20b won at 0.3–1.0 s per request.
status: published
tags: [LLM, Evaluation, Python]
---

Translation sits in the middle of V2V's pipeline. Speech-to-text hands it a
transcript, and voice synthesis waits for what it returns, so the model has
to be good and fast enough not to hold up the steps around it.

## The candidates

I compared three models:

- Qwen3-4B
- Gemma 3 12B
- gpt-oss-20b

## Testing on real payloads

I tested them on 11 real payloads, the same kind of text the pipeline
produces, instead of a public benchmark set. Transcripts from real videos are
what the model will see in production.

## The result

gpt-oss-20b won, at 0.3–1.0 s per request.

## What I would do again

- Choose with the product's own inputs.
- Measure latency in the same run as quality. A step in the middle of a
  pipeline has to be fast as well as right.
