/**
 * The mission log.
 *
 * Status is a state of work, not a date — no periods are recorded here
 * because none were given, and inventing them would be a lie told in a
 * very confident font.
 */
export type MissionStatus = 'completed' | 'current' | 'ongoing'

export interface Mission {
  id: string
  status: MissionStatus
  title: string
  org?: string
  body: string
  points: string[]
}

export const statusLabel: Record<MissionStatus, string> = {
  completed: 'COMPLETED',
  current: 'CURRENT',
  ongoing: 'ONGOING',
}

export const missions: Mission[] = [
  {
    id: 'dowo',
    status: 'current',
    title: 'DOWO — Uzbek voice AI call-center',
    org: 'Team project',
    body: 'Most of my time goes here now: fine-tuning the Uzbek TTS model and preparing and labeling its data. We launch once the voice quality is right.',
    points: [
      'Voice model fine-tuned on 2×T4 16 GB, tested on an RTX 5080',
      'Clone CER 0.049 at 1.4 GB VRAM',
      'Silero VAD with barge-in and resume',
      '100 checks in 7 new test files',
    ],
  },
  {
    id: 'v2v',
    status: 'ongoing',
    title: 'V2V — AI video dubbing',
    org: 'Main developer · ~266 commits',
    body: 'Moved speech-to-text, translation and voice synthesis onto our own GPU server.',
    points: [
      'faster-whisper, gpt-oss-20b and CosyVoice2 on one GPU',
      'Single-GPU-slot queue, 2 GB RAM cap per model',
      '33-request stress test with no OOM',
      'Next: Uzbek dubbing on DOWO’s TTS model',
    ],
  },
  {
    id: 'slaydtop',
    status: 'completed',
    title: 'SlaydTop — Telegram bot',
    org: 'Freelance',
    body: 'A Telegram bot used by 75 thousand people for presentations, independent work and reports.',
    points: ['Presentations, 3D presentations, video lessons', 'Files as PDF or DOCX/PPTX'],
  },
  {
    id: 'mentor',
    status: 'completed',
    title: 'C++ & algorithms mentor',
    org: 'PDP Academy',
    body: 'Taught C++ and algorithms to 35 students.',
    points: ['27 of 35 students won grants (77%)'],
  },
  {
    id: 'study',
    status: 'current',
    title: 'Software Engineering (AI/ML)',
    org: 'PDP University · 100% grant',
    body: 'Studying on a full grant.',
    points: [],
  },
]
