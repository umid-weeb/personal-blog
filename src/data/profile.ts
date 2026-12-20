/**
 * Content for the page routes (`/`, `/blog`). Every string exists in all three
 * languages with the same numbers in each — the switcher must never show mixed
 * copy. Only verified facts live here; nothing is rounded up.
 *
 * The 3D world at `/world` keeps its own data in projects.ts / skills.ts,
 * because those entries also drive textures and the bay layout.
 */
import type { Language } from '@/state/LanguageContext'

export type Text = Record<Language, string>

const tx = (en: string, uz: string, ru: string): Text => ({ en, uz, ru })

export const identity = {
  name: 'Ibroximjon Isroilov',
  handle: 'ibroximjon',
  domain: 'ibroximjon.uz',
  role: tx('backend & ai engineer', 'backend va ai muhandis', 'backend и ai инженер'),
  prompt: tx('whoami', 'whoami', 'whoami'),
  intro: tx(
    'I write Python backends and AI pipelines for speech recognition, translation and voice synthesis, and run them on our own GPU servers.',
    'Nutqni tanish, tarjima va ovoz sintezi uchun Python backend va AI pipeline’lar yozaman, keyin ularni o‘z GPU serverlarimizda ishga tushiraman.',
    'Пишу на Python бэкенды и AI-пайплайны для распознавания речи, перевода и синтеза голоса и запускаю их на наших GPU-серверах.',
  ),
}

export const nav = {
  about: tx('about', 'haqida', 'обо мне'),
  projects: tx('projects', 'loyihalar', 'проекты'),
  skills: tx('skills', 'ko‘nikmalar', 'навыки'),
  blog: tx('blog', 'blog', 'блог'),
  contact: tx('contact', 'aloqa', 'контакты'),
  demo: tx('3d demo', '3d demo', '3d демо'),
  theme: tx('theme', 'mavzu', 'тема'),
}

export interface Row {
  key: Text
  value: Text
  href?: string
}

export const about = {
  lead: tx(
    'I’m a backend and AI engineer, and I handle the DevOps side myself. I study Software Engineering (AI/ML) at PDP University on a full grant.',
    'Backend va AI muhandisman, DevOps ishlarini ham o‘zim qilaman. PDP University’da Software Engineering (AI/ML) yo‘nalishida to‘liq grant bilan o‘qiyman.',
    'Я backend и AI инженер, DevOps тоже делаю сам. Учусь в PDP University на Software Engineering (AI/ML) по полному гранту.',
  ),
  rows: [
    {
      key: tx('now', 'hozir', 'сейчас'),
      value: tx(
        'DOWO, an Uzbek voice AI call-center: fine-tuning the TTS model, preparing and labeling data',
        'DOWO, o‘zbekcha ovozli AI call-markaz: TTS modelini fine-tune qilish, data tayyorlash va labeling',
        'DOWO, голосовой AI call-центр на узбекском: дообучение TTS-модели, подготовка и разметка данных',
      ),
      href: 'https://dowo.uz',
    },
    {
      key: tx('teaching', 'o‘qitish', 'преподаю'),
      value: tx(
        'C++ and algorithms mentor at PDP Academy, 35 students',
        'PDP Academy’da C++ va algoritmlar mentori, 35 o‘quvchi',
        'Ментор по C++ и алгоритмам в PDP Academy, 35 студентов',
      ),
    },
    {
      key: tx('study', 'ta’lim', 'учёба'),
      value: tx(
        'Software Engineering (AI/ML) at PDP University, full grant',
        'PDP University, Software Engineering (AI/ML), to‘liq grant',
        'PDP University, Software Engineering (AI/ML), полный грант',
      ),
    },
    {
      key: tx('location', 'manzil', 'город'),
      value: tx('Tashkent, Uzbekistan', 'Toshkent, O‘zbekiston', 'Ташкент, Узбекистан'),
    },
    {
      key: tx('focus', 'fokus', 'фокус'),
      value: tx('Python · Speech AI · LLMs · DevOps', 'Python · Nutq AI · LLM · DevOps', 'Python · Speech AI · LLM · DevOps'),
    },
  ] satisfies Row[],
}

export interface Project {
  id: string
  name: string
  href?: string
  domain?: string
  role: Text
  summary: Text
  points: Text[]
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 'dowo',
    name: 'DOWO',
    href: 'https://dowo.uz',
    domain: 'dowo.uz',
    role: tx('team project · in progress', 'jamoaviy loyiha · jarayonda', 'командный проект · в работе'),
    summary: tx(
      'Uzbek voice AI call-center: the agent listens, answers and speaks back in real time.',
      'O‘zbekcha ovozli AI call-markaz: agent tinglaydi, javob beradi va real vaqtda gapiradi.',
      'Голосовой AI call-центр на узбекском: агент слушает, отвечает и говорит в реальном времени.',
    ),
    points: [
      tx(
        'Most of my time goes here now: we are fine-tuning the Uzbek TTS model and preparing and labeling its training data. We launch once the voice quality is right.',
        'Hozir asosiy vaqtim shunga ketyapti: o‘zbekcha TTS modelini fine-tune qilyapmiz, o‘qitish uchun datani tayyorlab, label qilyapmiz. Ovoz sifati kerakli darajaga yetgach ishga tushiramiz.',
        'Сейчас основное время уходит сюда: дообучаем узбекскую TTS-модель, готовим и размечаем для неё данные. Запустим, когда качество голоса будет таким, как нужно.',
      ),
      tx(
        'Fine-tuned the voice model on 2×T4 16 GB / 96 GB RAM, tested on an RTX 5080: clone CER 0.049 at 1.4 GB VRAM.',
        'Ovoz modelini 2×T4 16 GB / 96 GB RAM’da fine-tune qildim, RTX 5080’da sinadim: clone CER 0.049, 1.4 GB VRAM.',
        'Дообучил голосовую модель на 2×T4 16 GB / 96 GB RAM, проверил на RTX 5080: clone CER 0.049 при 1.4 GB VRAM.',
      ),
      tx(
        'Silero VAD (ONNX) handles barge-in and resume. The text stays in sync with the voice, and it holds up on mixed Uzbek–Russian speech.',
        'Silero VAD (ONNX) barge-in va davom ettirishni boshqaradi. Matn ovoz bilan sinxron, aralash o‘zbek–rus nutqida ham barqaror.',
        'Silero VAD (ONNX) отвечает за barge-in и продолжение. Текст синхронизирован с голосом и не сбивается на смешанной узбекско-русской речи.',
      ),
      tx(
        'Wrote 100 checks across 7 new test files.',
        '7 ta yangi test faylida 100 ta tekshiruv yozdim.',
        'Написал 100 проверок в 7 новых тестовых файлах.',
      ),
    ],
    stack: ['Python', 'TTS fine-tuning', 'Silero VAD', 'ONNX', 'CUDA'],
  },
  {
    id: 'osonslayd',
    name: 'OsonSlayd',
    href: 'https://osonslayd.uz',
    domain: 'osonslayd.uz',
    role: tx('backend & AI', 'backend va AI', 'backend и AI'),
    summary: tx(
      'Turns a topic or your documents into a presentation.',
      'Mavzu yoki hujjatlaringizdan taqdimot tayyorlaydi.',
      'Делает презентацию из темы или ваших документов.',
    ),
    points: [
      tx(
        'Multi-LLM orchestration over 10+ providers.',
        '10+ provayder ustida multi-LLM orkestratsiya.',
        'Мульти-LLM оркестрация поверх 10+ провайдеров.',
      ),
      tx(
        'Planner / builder split: strong models plan, cheaper models build.',
        'Planner / builder bo‘linishi: kuchli modellar reja tuzadi, arzonroqlari quradi.',
        'Разделение planner / builder: сильные модели планируют, дешёвые — собирают.',
      ),
      tx(
        'API key pooling with failover, and RAG over the uploaded documents.',
        'Failover bilan API kalitlar puli va yuklangan hujjatlar ustida RAG.',
        'Пул API-ключей с failover и RAG по загруженным документам.',
      ),
    ],
    stack: ['Python', 'LLMs', 'RAG'],
  },
  {
    id: 'v2v',
    name: 'V2V',
    href: 'https://v2v.best',
    domain: 'v2v.best',
    role: tx('main developer · ~266 commits', 'asosiy dasturchi · ~266 commit', 'основной разработчик · ~266 коммитов'),
    summary: tx(
      'Uzbek AI video dubbing: speech-to-text, translation and voice synthesis in one pipeline.',
      'O‘zbekcha AI video dublyaj: nutqdan matnga, tarjima va ovoz sintezi bitta pipeline’da.',
      'AI-дубляж видео на узбекский: распознавание речи, перевод и синтез голоса в одном пайплайне.',
    ),
    points: [
      tx(
        'Moved STT (faster-whisper large-v3-turbo), translation (gpt-oss-20b) and TTS (CosyVoice2) onto our own GPU server.',
        'STT (faster-whisper large-v3-turbo), tarjima (gpt-oss-20b) va TTS’ni (CosyVoice2) o‘z GPU serverimizga ko‘chirdim.',
        'Перенёс STT (faster-whisper large-v3-turbo), перевод (gpt-oss-20b) и TTS (CosyVoice2) на собственный GPU-сервер.',
      ),
      tx(
        'Picked gpt-oss-20b over Qwen3-4B and Gemma 3 12B after testing all three on 11 real payloads: 0.3–1.0 s per request.',
        'gpt-oss-20b’ni Qwen3-4B va Gemma 3 12B bilan 11 ta real so‘rovda solishtirib tanladim: har biriga 0.3–1.0 s.',
        'Выбрал gpt-oss-20b вместо Qwen3-4B и Gemma 3 12B по тесту на 11 реальных запросах: 0.3–1.0 с на запрос.',
      ),
      tx(
        'Docker-free systemd services, a single-GPU-slot queue and a 2 GB RAM cap per model on a shared 7.7 GB server. A 33-request stress test ran with no OOM.',
        'Docker’siz systemd servislar, bitta GPU slotli navbat va 7.7 GB umumiy serverda har modelga 2 GB RAM limiti. 33 so‘rovli stress testda OOM bo‘lmadi.',
        'systemd-сервисы без Docker, очередь на один GPU-слот и лимит 2 GB RAM на модель на общем сервере 7.7 GB. Стресс-тест на 33 запроса прошёл без OOM.',
      ),
      tx(
        'HLS live preview, failover to CPU or a fallback provider, and CI with lint, dependency audit and secret scan.',
        'HLS jonli ko‘rish, CPU/zaxira provayderga failover, lint, dependency audit va secret scan bilan CI.',
        'HLS live-превью, failover на CPU/резервного провайдера, CI с lint, аудитом зависимостей и поиском секретов.',
      ),
      tx(
        'Next: V2V will use the TTS model from DOWO for Uzbek dubbing.',
        'Keyingi qadam: o‘zbekcha dublyaj uchun V2V DOWO’ning TTS modelidan foydalanadi.',
        'Дальше: для узбекского дубляжа V2V будет использовать TTS-модель из DOWO.',
      ),
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'CUDA', 'AWS EC2', 'Cloudflare'],
  },
  {
    id: 'slaydtop',
    name: 'SlaydTop bot',
    role: tx('freelance · 75K users', 'frilans · 75 ming foydalanuvchi', 'фриланс · 75 тыс. пользователей'),
    summary: tx(
      'A Telegram bot used by 75 thousand people for school and university work.',
      '75 ming kishi o‘qish uchun foydalanadigan Telegram bot.',
      'Telegram-бот для учёбы, которым пользуются 75 тысяч человек.',
    ),
    points: [
      tx(
        'Students and teachers pick a task and get a finished file: presentations, 3D presentations, video lessons, independent work and reports.',
        'Talaba va ustozlar vazifani tanlab, tayyor fayl oladi: taqdimot, 3D taqdimot, video dars, mustaqil ish va referat.',
        'Студенты и преподаватели выбирают задачу и получают готовый файл: презентацию, 3D-презентацию, видеоурок, самостоятельную работу или реферат.',
      ),
      tx(
        'Files come as PDF, or as DOCX/PPTX for editing.',
        'Fayllar PDF ko‘rinishida yoki tahrirlash uchun DOCX/PPTX’da keladi.',
        'Файлы приходят в PDF или в DOCX/PPTX для правки.',
      ),
    ],
    stack: ['Telegram Bot API', 'AI generation', 'PDF / DOCX / PPTX'],
  },
]

export interface Figure {
  value: string
  label: Text
}

/** The page's "experience" block: verified numbers instead of years. */
export const figures: Figure[] = [
  { value: '0.049', label: tx('voice clone CER (DOWO)', 'ovoz klon CER (DOWO)', 'CER клона голоса (DOWO)') },
  { value: '1.4 GB', label: tx('VRAM for the fine-tuned voice model (DOWO)', 'fine-tune qilingan ovoz modeli VRAM’i (DOWO)', 'VRAM дообученной голосовой модели (DOWO)') },
  { value: '100', label: tx('checks in 7 new test files (DOWO)', '7 ta yangi test faylidagi tekshiruvlar (DOWO)', 'проверок в 7 новых тестовых файлах (DOWO)') },
  { value: '10+', label: tx('LLM providers orchestrated (OsonSlayd)', 'boshqarilgan LLM provayderlar (OsonSlayd)', 'LLM-провайдеров в оркестрации (OsonSlayd)') },
  { value: '~266', label: tx('commits on V2V', 'V2V’dagi commitlar', 'коммитов в V2V') },
  { value: '0', label: tx('OOM crashes in a 33-request stress test (V2V)', '33 so‘rovli stress testda OOM (V2V)', 'OOM в стресс-тесте на 33 запроса (V2V)') },
  { value: '75K', label: tx('people use the SlaydTop Telegram bot', 'kishi SlaydTop Telegram botidan foydalanadi', 'человек пользуются Telegram-ботом SlaydTop') },
  { value: '27 / 35', label: tx('students I mentored won grants', 'men o‘qitgan o‘quvchilar grant yutdi', 'моих студентов выиграли гранты') },
]

export interface SkillGroup {
  title: Text
  items: { name: string; where: string }[]
}

export const skills: SkillGroup[] = [
  {
    title: tx('backend', 'backend', 'backend'),
    items: [
      { name: 'Python', where: 'V2V · DOWO · OsonSlayd' },
      { name: 'FastAPI', where: 'V2V' },
      { name: 'PostgreSQL', where: 'V2V' },
      { name: 'Redis', where: 'V2V' },
      { name: 'Telegram Bot API', where: 'SlaydTop' },
    ],
  },
  {
    title: tx('ai / ml', 'ai / ml', 'ai / ml'),
    items: [
      { name: 'faster-whisper (STT)', where: 'V2V' },
      { name: 'CosyVoice2 (TTS)', where: 'V2V' },
      { name: 'LLM selection & orchestration', where: 'V2V · OsonSlayd' },
      { name: 'RAG', where: 'OsonSlayd' },
      { name: 'Voice fine-tuning · Silero VAD', where: 'DOWO' },
    ],
  },
  {
    title: tx('devops & infra', 'devops va infra', 'devops и инфра'),
    items: [
      { name: 'Linux · systemd', where: 'V2V' },
      { name: 'CUDA / GPU servers', where: 'V2V · DOWO' },
      { name: 'AWS EC2', where: 'V2V' },
      { name: 'Cloudflare', where: 'V2V' },
      { name: 'CI: lint · audit · secret scan', where: 'V2V' },
    ],
  },
  {
    title: tx('core', 'asos', 'база'),
    items: [
      { name: 'C++', where: 'PDP Academy' },
      { name: 'Algorithms', where: 'PDP Academy' },
    ],
  },
]

export const sections = {
  about: tx('about', 'haqida', 'обо мне'),
  projects: tx('projects', 'loyihalar', 'проекты'),
  figures: tx('numbers', 'raqamlar', 'цифры'),
  skills: tx('skills', 'ko‘nikmalar', 'навыки'),
  writing: tx('writing', 'maqolalar', 'статьи'),
  contact: tx('contact', 'aloqa', 'контакты'),
}

export const writing = {
  lead: tx(
    'Notes on the systems behind these projects.',
    'Shu loyihalar ortidagi tizimlar haqida qaydlar.',
    'Заметки о системах за этими проектами.',
  ),
  all: tx('all posts', 'barcha maqolalar', 'все статьи'),
  empty: tx('First post is on the way.', 'Birinchi maqola tayyorlanmoqda.', 'Первая статья в работе.'),
  min: tx('min', 'daq', 'мин'),
  back: tx('home', 'bosh sahifa', 'главная'),
  next: tx('next', 'keyingi', 'далее'),
  notFound: tx('No post at that address.', 'Bu manzilda maqola yo‘q.', 'По этому адресу статьи нет.'),
  enOnly: tx('', 'Maqolalar ingliz tilida.', 'Статьи на английском.'),
}

export const contact = {
  lead: tx(
    'I’m open to backend, AI and DevOps roles. Message me on Telegram or LinkedIn.',
    'Backend, AI va DevOps lavozimlariga ochiqman. Telegram yoki LinkedIn’da yozing.',
    'Открыт к позициям в backend, AI и DevOps. Пишите в Telegram или LinkedIn.',
  ),
  links: [
    { key: 'telegram', value: '@pymuhandis', href: 'https://t.me/pymuhandis' },
    { key: 'github', value: 'umid-weeb', href: 'https://github.com/umid-weeb' },
    {
      key: 'linkedin',
      value: 'ibroximjon-isroilov',
      href: 'https://www.linkedin.com/in/ibroximjon-isroilov-96945536b/',
    },
    { key: 'cv', value: 'Ibroximjon-Isroilov-CV.pdf', href: '/Ibroximjon-Isroilov-CV.pdf' },
  ],
}

export const footer = tx(
  'built with react + vite · deployed on vercel',
  'react + vite’da qurilgan · vercel’da ishlaydi',
  'сделано на react + vite · деплой на vercel',
)
