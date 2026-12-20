---
slug: three-models-one-small-server
title: Three AI models on one small server
project: V2V
summary: How V2V's speech-to-text, translation and voice synthesis moved onto our own GPU server, and how they share 7.7 GB of RAM.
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

The server is shared and has 7.7 GB of RAM, so most of the decisions below
are about memory.

## One GPU slot, one queue

Three models that each use the GPU will sooner or later want it at the same
moment. Jobs go through a queue with a single GPU slot: one model works on
the card at a time, and the rest wait their turn.

## A RAM cap per model

Each model service has a 2 GB RAM cap. On a shared 7.7 GB machine, a model
that grows without a limit can starve everything else running there. With a
cap, only that one service fails.

## systemd instead of Docker

The model services run as plain systemd services, without Docker. systemd
already gives each service restarts, logs and resource limits, and nothing
extra sits between the model and the GPU.

## The stress test

I sent 33 requests at the setup to see what happens when they arrive
together. It finished with no OOM.

## When the GPU server is down

Self-hosting adds one more thing that can fail: the server itself. V2V can
fail over to CPU or a fallback provider, so a request still has a path when
the GPU server does not answer.
