/** Identity and copy. No component hard-codes a word of this. */

export const site = {
  name: 'IBROXIMJON',
  person: 'Ibroximjon Isroilov',
  role: 'Backend & AI Engineer',
  domain: 'ibroximjon.uz',
  origin: 'https://ibroximjon.uz',
  title: 'Ibroximjon Isroilov — Backend & AI Engineer',
  description:
    'Ibroximjon Isroilov — backend & AI engineer. Python backends, speech AI (STT/TTS), LLMs and DevOps. Fine-tuning an Uzbek TTS model for DOWO; main developer of V2V, an Uzbek AI video dubbing platform.',
} as const

export const about = {
  heading: 'IBROXIMJON',
  role: 'Backend & AI Engineer',
  statement:
    'I write Python backends and AI pipelines for speech recognition, translation and voice synthesis.',
  body: 'I run them on our own GPU servers and handle the DevOps myself. Right now most of my time goes to DOWO’s Uzbek TTS model.',
  closing: ['Software Engineering (AI/ML) at PDP University.', 'Full grant.'],
  disciplines: ['Python', 'FastAPI', 'Speech AI', 'LLMs', 'RAG', 'CUDA', 'DevOps'],
} as const

export const contact = {
  heading: 'Hiring?',
  sub: 'Let’s talk.',
  body: 'Open to backend, AI and DevOps roles.',
  /* Only links that already existed in this repository. Nothing invented. */
  links: [
    { id: 'telegram', label: 'TELEGRAM', value: '@pymuhandis', href: 'https://t.me/pymuhandis' },
    {
      id: 'github',
      label: 'GITHUB',
      value: 'github.com/umid-weeb',
      href: 'https://github.com/umid-weeb',
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      value: 'ibroximjon-isroilov',
      href: 'https://www.linkedin.com/in/ibroximjon-isroilov-96945536b/',
    },
    { id: 'web', label: 'WEB', value: 'ibroximjon.uz', href: 'https://ibroximjon.uz/portfolio' },
  ],
} as const

export const lab = {
  title: 'LAB',
  /* Rendered on the module in the world. */
  caption: 'FIELD NOTES',
  /* Shown only when no articles are filed. */
  status: 'COMING SOON',
  body: 'Notes on the systems behind these projects.',
} as const
