/**
 * The SKILLS array, as a constellation.
 *
 * `context` is where the technology was actually used — never a duration,
 * a rating or a percentage, none of which would be true.
 */
export interface Skill {
  name: string
  context: string
}

export interface SkillGroup {
  id: string
  label: string
  /** Shown while the group is selected. */
  note: string
  accent: string
  items: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    note: 'Python services that sit in front of the models.',
    accent: '#7dffb0',
    items: [
      { name: 'Python', context: 'The language behind DOWO, V2V and OsonSlayd.' },
      { name: 'FastAPI', context: 'The V2V API.' },
      { name: 'PostgreSQL', context: 'V2V’s main database.' },
      { name: 'Redis', context: 'Part of the V2V stack.' },
      { name: 'Telegram Bot API', context: 'SlaydTop, a bot with 75K users.' },
    ],
  },
  {
    id: 'ai',
    label: 'AI / ML',
    note: 'Speech in, speech out, and the LLM work in between.',
    accent: '#c4a4ff',
    items: [
      { name: 'faster-whisper', context: 'Speech-to-text in V2V (large-v3-turbo).' },
      { name: 'CosyVoice2', context: 'Voice synthesis in V2V.' },
      { name: 'TTS fine-tuning', context: 'DOWO’s Uzbek voice model: CER 0.049 at 1.4 GB VRAM.' },
      { name: 'Data labeling', context: 'Preparing and labeling DOWO’s TTS training data.' },
      { name: 'Silero VAD', context: 'Barge-in and resume in DOWO, run through ONNX.' },
      { name: 'LLM selection', context: 'gpt-oss-20b over Qwen3-4B and Gemma 3 12B, tested on 11 real payloads.' },
      { name: 'Multi-LLM orchestration', context: 'OsonSlayd: 10+ providers, planner / builder split.' },
      { name: 'RAG', context: 'OsonSlayd answers from the uploaded documents.' },
      { name: 'PyTorch', context: 'Training and fine-tuning the voice model.' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    note: 'Running models on servers we own.',
    accent: '#ffd36e',
    items: [
      { name: 'Linux', context: 'Every server I run.' },
      { name: 'systemd', context: 'V2V’s model services, without Docker.' },
      { name: 'CUDA / GPU', context: 'Own GPU server for V2V; 2×T4 and RTX 5080 for DOWO.' },
      { name: 'AWS EC2', context: 'V2V hosting.' },
      { name: 'Cloudflare', context: 'In front of V2V.' },
      { name: 'CI', context: 'Lint, dependency audit and secret scan on V2V.' },
    ],
  },
  {
    id: 'core',
    label: 'Core',
    note: 'What I teach.',
    accent: '#5ad1ff',
    items: [
      { name: 'C++', context: 'Taught to 35 students at PDP Academy.' },
      { name: 'Algorithms', context: '27 of my 35 PDP Academy students won grants.' },
    ],
  },
]

export const allSkills = skillGroups.flatMap((g) =>
  g.items.map((s) => ({ ...s, group: g.id, accent: g.accent })),
)
