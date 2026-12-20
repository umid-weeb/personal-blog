---
slug: choosing-a-translation-model
title: Picking a translation model with real payloads
project: V2V
summary: Three candidate models, eleven real requests from the product, one winner — gpt-oss-20b at 0.3–1.0 s per request.
status: published
tags: [LLM, Evaluation, Python]
---

Translation sits in the middle of V2V's pipeline: speech-to-text hands it a
transcript, and voice synthesis is waiting for what it returns. So the model
has to be good *and* fast enough not to stall the steps around it.

## The candidates

I compared three models:

- **Qwen3-4B**
- **Gemma 3 12B**
- **gpt-oss-20b**

## Test on what the product actually sends

Instead of a benchmark set, I tested on **11 real payloads** — the kind of
text the pipeline really produces. A model that wins on clean sentences can
still lose on a noisy transcript, and the transcript is what it will see in
production.

## The result

**gpt-oss-20b** won, at **0.3–1.0 s per request**. That is fast enough that
translation is not the step anyone waits on.

## What I would keep doing

- Choose with the product's own inputs, not a generic dataset.
- Measure latency in the same run as quality — a model that is right but
  slow is still the wrong choice for a step in the middle of a pipeline.
