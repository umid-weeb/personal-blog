/**
 * The exhibits in the PROJECTS bay.
 *
 * Data only — nothing here knows it will be rendered as a hologram. The
 * monolith in the world, the panel that opens over it and the bay list all
 * read from this one array. uz/ru copy lives in LanguageContext under
 * `project:<id>:category` and `project:<id>:description`.
 */
export interface Project {
  id: string
  /** Two-digit exhibit number, shown in-world and in the panel. */
  index: string
  name: string
  category: string
  /** Reads on its own, without the image. */
  description: string
  technologies: string[]
  /** Under /public/projects — replace the file, nothing else changes. */
  image: string
  /** Present ⇒ the panel renders VIEW LIVE PROJECT. */
  url?: string
  domain?: string
  /** Shown in place of a live link when there is no public URL. */
  availability?: string
  /** Drives the hologram's light and the panel's accent. */
  accent: string
}

export const projects: Project[] = [
  {
    id: 'dowo',
    index: '01',
    name: 'DOWO',
    category: 'Uzbek voice AI call-center · team project · in progress',
    description:
      'An AI operator that answers calls in Uzbek: it listens, replies and speaks back in real time. Most of my time goes here now. We are fine-tuning the Uzbek TTS model and preparing and labeling its training data, and we launch once the voice quality is right. I fine-tuned the voice model on 2×T4 16 GB with 96 GB RAM and tested it on an RTX 5080: clone CER 0.049 at 1.4 GB VRAM. Silero VAD (ONNX) handles barge-in and resume, the text stays in sync with the voice, and it holds up on mixed Uzbek–Russian speech. 100 checks in 7 new test files.',
    technologies: ['Python', 'PyTorch', 'TTS fine-tuning', 'Silero VAD', 'ONNX', 'CUDA'],
    image: '/projects/dowo.png',
    url: 'https://dowo.uz',
    domain: 'dowo.uz',
    accent: '#3d7bff',
  },
  {
    id: 'osonslayd',
    index: '02',
    name: 'OsonSlayd',
    category: 'AI presentations from documents',
    description:
      'Turns a topic or your documents into a presentation or a written paper. Under the hood, multi-LLM orchestration runs over 10+ providers: strong models plan, cheaper models build. API keys are pooled with failover, and RAG works over the uploaded documents.',
    technologies: ['Python', 'LLMs', 'RAG', 'Multi-provider failover'],
    image: '/projects/osonslayd.png',
    url: 'https://osonslayd.uz',
    domain: 'osonslayd.uz',
    accent: '#5ad1ff',
  },
  {
    id: 'v2v',
    index: '03',
    name: 'V2V',
    category: 'Uzbek AI video dubbing · main developer',
    description:
      'Dubs video into Uzbek: speech-to-text, translation and voice synthesis in one pipeline. I am the main developer (~266 commits). I moved STT (faster-whisper large-v3-turbo), translation (gpt-oss-20b, picked over Qwen3-4B and Gemma 3 12B on 11 real payloads, 0.3–1.0 s) and TTS (CosyVoice2) onto our own GPU server. Docker-free systemd services, a single-GPU-slot queue and a 2 GB RAM cap per model keep it inside a shared 7.7 GB server; a 33-request stress test ran with no OOM. HLS live preview, CPU/fallback failover, and CI with lint, dependency audit and secret scan. Next, V2V will use the TTS model from DOWO for Uzbek dubbing.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'CUDA', 'AWS EC2', 'Cloudflare'],
    image: '/projects/v2v.png',
    url: 'https://v2v.best',
    domain: 'v2v.best',
    accent: '#ff3b47',
  },
  {
    id: 'slaydtop',
    index: '04',
    name: 'SlaydTop bot',
    category: 'Telegram bot · freelance · 75K users',
    description:
      'A Telegram bot used by 75 thousand people, built as freelance work. Students and teachers pick a task and get a finished file back: presentations, 3D presentations, an animated ending, professional slides, video lessons, independent work and reports. Results come as PDF, or as DOCX/PPTX for editing.',
    technologies: ['Telegram Bot API', 'AI generation', 'PDF / DOCX / PPTX'],
    image: '/projects/slaydtop.png',
    availability: 'AVAILABLE ON TELEGRAM',
    accent: '#2aabee',
  },
]

export function getProject(id: string) {
  return projects.find((p) => p.id === id)
}
