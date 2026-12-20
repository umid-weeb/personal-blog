---
slug: three-models-one-small-server
title: Three AI models on one small server
project: V2V
summary: How V2V's speech-to-text, translation and voice synthesis moved onto our own GPU server — and why the hard limit was RAM, not the GPU.
status: published
tags: [Python, CUDA, systemd, DevOps]
---

V2V dubs video into Uzbek. Every request goes through three models in a row:
speech-to-text, translation, then voice synthesis. I moved all three onto our
own GPU server:

| Stage       | Model                          |
| ----------- | ------------------------------ |
| STT         | faster-whisper large-v3-turbo  |
| Translation | gpt-oss-20b                    |
| TTS         | CosyVoice2                     |

The server is shared, and it has **7.7 GB of RAM**. That number shaped every
decision below more than the GPU did.

## One GPU slot, one queue

Three models that each want the GPU will, sooner or later, all want it at the
same moment. Instead of letting them fight over it, jobs go through a queue
with a **single GPU slot**: one model works on the card at a time, everything
else waits its turn. Waiting is predictable. Running out of memory is not.

## A RAM cap per model

Each model service has a **2 GB RAM cap**. On a shared 7.7 GB machine, a model
that grows without a limit does not just crash itself — it takes the
neighbours down with it. A cap turns that into a failure of one service, which
the rest of the system can survive.

## systemd instead of Docker

The model services run as plain **systemd services**, without Docker. systemd
already gives me what I needed here: restarts, logs and resource limits per
service, with nothing extra sitting between the model and the GPU.

## Proving it

A setup like this is only as good as the moment everything arrives at once,
so I stress-tested it with **33 requests**. It finished with **no OOM**.

## When the GPU is not there

Self-hosting adds a failure mode: the server itself. V2V keeps a **CPU /
fallback provider failover**, so a request still has a path when the GPU
server does not answer.
