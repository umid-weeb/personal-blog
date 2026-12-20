/** The six stages, in order. The order is the message. */
export interface ProcessStep {
  n: string
  title: string
  body: string
}

export const processSteps: ProcessStep[] = [
  {
    n: '01',
    title: 'Problem',
    body: 'Start from what the user needs to hear, read or get back, and how fast.',
  },
  {
    n: '02',
    title: 'Data',
    body: 'Collect, clean and label the data. For DOWO’s Uzbek TTS this is most of the work.',
  },
  {
    n: '03',
    title: 'Model choice',
    body: 'Test candidates on real payloads from the product, measuring quality and latency in the same run.',
  },
  {
    n: '04',
    title: 'Backend',
    body: 'Wrap the models in Python services with queues, limits and a fallback path.',
  },
  {
    n: '05',
    title: 'Deployment',
    body: 'Run it on our own GPU servers with systemd, RAM caps and CI checks.',
  },
  {
    n: '06',
    title: 'Stress test',
    body: 'Load it before launch. V2V ran a 33-request stress test with no OOM.',
  },
]
