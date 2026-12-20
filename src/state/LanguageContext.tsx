import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'en' | 'uz' | 'ru'

type LanguageCopy = {
  initializing: string
  ready: string
  steps: string[]
  enterWorld: string
  startDemo: string
  portfolio: string
  openPortfolio: string
  beta: string
  languageLabel: string
  demoTour: string
  viewWork: string
  viewLiveProject: string
  noPublicDeployment: string
  selectedWork: string
  selectedWorkLead: string
  stack: string
  stackLead: string
  missionLog: string
  missionLead: string
  process: string
  processLead: string
  lab: string
  fieldNotes: string
  contact: string
  viewAllNotes: string
  read: string
  open: string
  close: string
  returnToBay: string
  backToLab: string
  next: string
  selectTechnology: string
  tapToExplore: string
  interact: string
  dragMove: string
  swipeLook: string
  tapInteract: string
  sound: string
  muteAmbience: string
  enableAmbience: string
  liveAt: string
  stackLabel: string
  keyboardMove: string
  keyboardLook: string
}

type Localized = { en: string; uz: string; ru: string }

const localized = (en: string, uz: string, ru: string): Localized => ({ en, uz, ru })

const content: Record<string, Localized> = {
  'project:dowo:category': localized('Uzbek voice AI call-center · team project · in progress', 'O‘zbekcha ovozli AI call-markaz · jamoaviy loyiha · jarayonda', 'Голосовой AI call-центр на узбекском · командный проект · в работе'),
  'project:dowo:description': localized('', 'O‘zbek tilida qo‘ng‘iroqlarga javob beradigan AI operator: tinglaydi, javob beradi va real vaqtda gapiradi. Hozir asosiy vaqtim shunga ketyapti: o‘zbekcha TTS modelini fine-tune qilyapmiz, o‘qitish uchun datani tayyorlab, label qilyapmiz. Ovoz sifati kerakli darajaga yetgach ishga tushiramiz. Ovoz modelini 2×T4 16 GB / 96 GB RAM’da fine-tune qildim, RTX 5080’da sinadim: clone CER 0.049, 1.4 GB VRAM. Silero VAD (ONNX) barge-in va davom ettirishni boshqaradi, matn ovoz bilan sinxron, aralash o‘zbek–rus nutqida ham barqaror. 7 ta yangi test faylida 100 ta tekshiruv.', 'AI-оператор, который отвечает на звонки на узбекском: слушает, отвечает и говорит в реальном времени. Сейчас основное время уходит сюда: дообучаем узбекскую TTS-модель, готовим и размечаем для неё данные. Запустим, когда качество голоса будет таким, как нужно. Голосовую модель дообучал на 2×T4 16 GB / 96 GB RAM и проверял на RTX 5080: clone CER 0.049 при 1.4 GB VRAM. Silero VAD (ONNX) отвечает за barge-in и продолжение, текст синхронизирован с голосом, модель стабильна на смешанной узбекско-русской речи. 100 проверок в 7 новых тестовых файлах.'),
  'project:osonslayd:category': localized('AI presentations from documents', 'Hujjatlardan AI taqdimotlar', 'AI-презентации из документов'),
  'project:osonslayd:description': localized('', 'Mavzu yoki hujjatlaringizdan taqdimot yoki yozma ish tayyorlaydi. Ichida 10+ provayder ustida multi-LLM orkestratsiya ishlaydi: kuchli modellar reja tuzadi, arzonroqlari quradi. API kalitlar failover bilan pulda turadi, RAG yuklangan hujjatlar ustida ishlaydi.', 'Делает презентацию или письменную работу из темы или ваших документов. Внутри мульти-LLM оркестрация поверх 10+ провайдеров: сильные модели планируют, дешёвые собирают. API-ключи в пуле с failover, RAG работает по загруженным документам.'),
  'project:v2v:category': localized('Uzbek AI video dubbing · main developer', 'O‘zbekcha AI video dublyaj · asosiy dasturchi', 'AI-дубляж видео на узбекский · основной разработчик'),
  'project:v2v:description': localized('', 'Videoni o‘zbek tiliga dublyaj qiladi: nutqdan matnga, tarjima va ovoz sintezi bitta pipeline’da. Asosiy dasturchiman (~266 commit). STT (faster-whisper large-v3-turbo), tarjima (gpt-oss-20b, 11 ta real so‘rovda Qwen3-4B va Gemma 3 12B’dan yaxshi chiqdi, 0.3–1.0 s) va TTS’ni (CosyVoice2) o‘z GPU serverimizga ko‘chirdim. Docker’siz systemd servislar, bitta GPU slotli navbat va har modelga 2 GB RAM limiti 7.7 GB umumiy serverga sig‘dirib turadi; 33 so‘rovli stress testda OOM bo‘lmadi. HLS jonli ko‘rish, CPU/zaxira failover, lint, dependency audit va secret scan bilan CI. Keyingi qadam: o‘zbekcha dublyaj uchun V2V DOWO’ning TTS modelidan foydalanadi.', 'Дублирует видео на узбекский: распознавание речи, перевод и синтез голоса в одном пайплайне. Я основной разработчик (~266 коммитов). Перенёс STT (faster-whisper large-v3-turbo), перевод (gpt-oss-20b, выбран вместо Qwen3-4B и Gemma 3 12B по 11 реальным запросам, 0.3–1.0 с) и TTS (CosyVoice2) на собственный GPU-сервер. systemd-сервисы без Docker, очередь на один GPU-слот и лимит 2 GB RAM на модель держат всё в рамках общего сервера на 7.7 GB; стресс-тест на 33 запроса прошёл без OOM. HLS live-превью, failover на CPU/резервного провайдера, CI с lint, аудитом зависимостей и поиском секретов. Дальше V2V будет использовать TTS-модель из DOWO для узбекского дубляжа.'),
  'project:slaydtop:category': localized('Telegram bot · freelance · 75K users', 'Telegram bot · frilans · 75 ming foydalanuvchi', 'Telegram-бот · фриланс · 75 тыс. пользователей'),
  'project:slaydtop:description': localized('', '75 ming kishi foydalanadigan Telegram bot, frilans sifatida qilingan. Talaba va ustozlar vazifani tanlab, tayyor fayl oladi: taqdimot, 3D taqdimot, animatsiyali yakun, professional slayd, video dars, mustaqil ish va referat. Natija PDF ko‘rinishida yoki tahrirlash uchun DOCX/PPTX’da keladi.', 'Telegram-бот, которым пользуются 75 тысяч человек, сделан на фрилансе. Студенты и преподаватели выбирают задачу и получают готовый файл: презентацию, 3D-презентацию, анимированную концовку, профессиональные слайды, видеоурок, самостоятельную работу или реферат. Результат приходит в PDF или в DOCX/PPTX для правки.'),
  'project:slaydtop:availability': localized('', 'TELEGRAM’DA ISHLAYDI', 'РАБОТАЕТ В TELEGRAM'),
  'about:statement': localized('', 'Nutqni tanish, tarjima va ovoz sintezi uchun Python backend va AI pipeline’lar yozaman.', 'Пишу на Python бэкенды и AI-пайплайны для распознавания речи, перевода и синтеза голоса.'),
  'about:body': localized('', 'Ularni o‘z GPU serverlarimizda ishga tushiraman, DevOps’ni ham o‘zim qilaman. Hozir asosiy vaqtim DOWO’ning o‘zbekcha TTS modeliga ketyapti.', 'Запускаю их на наших GPU-серверах, DevOps делаю сам. Сейчас основное время уходит на узбекскую TTS-модель DOWO.'),
  'about:closing0': localized('', 'PDP University, Software Engineering (AI/ML).', 'PDP University, Software Engineering (AI/ML).'),
  'about:closing1': localized('', '100% grant.', 'Полный грант.'),
  'zone:about:label': localized('ABOUT', 'MEN HAQIMDA', 'ОБО МНЕ'),
  'zone:projects:label': localized('PROJECTS', 'LOYIHALAR', 'ПРОЕКТЫ'),
  'zone:skills:label': localized('SKILLS', 'KO‘NIKMALAR', 'НАВЫКИ'),
  'zone:experience:label': localized('EXPERIENCE', 'TAJRIBA', 'ОПЫТ'),
  'zone:process:label': localized('PROCESS', 'JARAYON', 'ПРОЦЕСС'),
  'zone:lab:label': localized('LAB', 'LABORATORIYA', 'ЛАБОРАТОРИЯ'),
  'zone:contact:label': localized('CONTACT', 'ALOQA', 'КОНТАКТЫ'),
  'zone:about:caption': localized('IDENTITY', 'SHAXSIYAT', 'ЛИЧНОСТЬ'),
  'zone:projects:caption': localized('EXHIBITS', 'EKSPONATLAR', 'ЭКСПОНАТЫ'),
  'zone:skills:caption': localized('SYSTEMS', 'TIZIMLAR', 'СИСТЕМЫ'),
  'zone:experience:caption': localized('MISSION LOG', 'TAJRIBA JURNALI', 'ЖУРНАЛ РАБОТ'),
  'zone:process:caption': localized('IDEA → PRODUCTION', 'G‘OYA → PRODUCTION', 'ИДЕЯ → ПРОДАКШЕН'),
  'zone:lab:caption': localized('FIELD NOTES', 'AMALIY QAYDLAR', 'ПРАКТИЧЕСКИЕ ЗАМЕТКИ'),
  'zone:contact:caption': localized('UPLINK', 'ALOQA KANALI', 'КАНАЛ СВЯЗИ'),
}

const copy: Record<Language, LanguageCopy> = {
  en: {
    initializing: 'INITIALIZING DIGITAL SPACE…',
    ready: 'SYSTEM READY',
    steps: ['ESTABLISHING UPLINK', 'BUILDING STATION GEOMETRY', 'CALIBRATING OPTICS', 'SYNCHRONISING EXHIBITS'],
    enterWorld: 'ENTER THE DEMO TOUR',
    startDemo: 'START THE DEMO TOUR',
    portfolio: '← PORTFOLIO',
    openPortfolio: 'OPEN THE PORTFOLIO',
    beta: 'BETA',
    languageLabel: 'LANGUAGE',
    demoTour: 'DEMO TOUR', viewWork: 'VIEW THE WORK', viewLiveProject: 'VIEW LIVE PROJECT', noPublicDeployment: 'NO PUBLIC DEPLOYMENT', selectedWork: 'SELECTED WORK', selectedWorkLead: 'What I build and run.', stack: 'STACK', stackLead: 'What I build with.', missionLog: 'MISSION LOG', missionLead: 'Where the work happened.', process: 'PROCESS', processLead: 'From idea to production.', lab: 'LAB', fieldNotes: 'FIELD NOTES', contact: 'UPLINK', viewAllNotes: 'ALL NOTES', read: 'READ', open: 'OPEN', close: 'Close', returnToBay: 'RETURN TO BAY', backToLab: 'BACK TO THE LAB', next: 'NEXT', selectTechnology: 'Select a technology.', tapToExplore: 'TAP TO EXPLORE', interact: 'INTERACT', dragMove: 'DRAG MOVE', swipeLook: 'SWIPE LOOK', tapInteract: 'TAP INTERACT', keyboardMove: 'W A S D MOVE', keyboardLook: 'DRAG LOOK', sound: 'SOUND', muteAmbience: 'Mute ambience', enableAmbience: 'Enable ambience', liveAt: 'LIVE AT', stackLabel: 'STACK',
  },
  uz: {
    initializing: 'RAQAMLI MAKON YUKLANMOQDA…',
    ready: 'TIZIM TAYYOR',
    steps: ['ALOQA O‘RNATILMOQDA', 'STANSIYA TUZILMOQDA', 'OPTIKA SOZLANMOQDA', 'EKSPONATLAR SINXRONLANMOQDA'],
    enterWorld: 'DEMO TOURGA KIRISH',
    startDemo: 'DEMO TOURNI BOSHLASH',
    portfolio: '← PORTFOLIO',
    openPortfolio: 'PORTFOLIOGA KIRISH',
    beta: 'BETA',
    languageLabel: 'TIL',
    demoTour: 'DEMO SAYOHATI', viewWork: 'ISHLARNI KO‘RISH', viewLiveProject: 'LOYIHANI KO‘RISH', noPublicDeployment: 'OCHIQ DEPLOY YO‘Q', selectedWork: 'TANLANGAN ISHLAR', selectedWorkLead: 'Men quradigan va ishlatib turadigan loyihalar.', stack: 'STEK', stackLead: 'Qaysi texnologiyalar bilan ishlayman.', missionLog: 'TAJRIBA JURNALI', missionLead: 'Ishlar qayerda bajarilgan.', process: 'JARAYON', processLead: 'G‘oyadan productiongacha.', lab: 'LABORATORIYA', fieldNotes: 'AMALIY QAYDLAR', contact: 'ALOQA', viewAllNotes: 'BARCHA QAYDLAR', read: 'O‘QISH', open: 'OCHISH', close: 'Yopish', returnToBay: 'KO‘RGAZMA ZALIGA QAYTISH', backToLab: 'LABORATORIYAGA QAYTISH', next: 'KEYINGI', selectTechnology: 'Texnologiyani tanlang.', tapToExplore: 'KO‘RISH UCHUN BOSING', interact: 'O‘ZARO TA’SIR', dragMove: 'SURING — HARAKAT', swipeLook: 'SURING — QARANG', tapInteract: 'BOSING — O‘ZARO TA’SIR', keyboardMove: 'W A S D HARAKAT', keyboardLook: 'SURISH — QARASH', sound: 'OVOZ', muteAmbience: 'Fon ovozini o‘chirish', enableAmbience: 'Fon ovozini yoqish', liveAt: 'MANZIL', stackLabel: 'TEXNOLOGIYALAR',
  },
  ru: {
    initializing: 'ЦИФРОВОЕ ПРОСТРАНСТВО ЗАПУСКАЕТСЯ…',
    ready: 'СИСТЕМА ГОТОВА',
    steps: ['СОЕДИНЕНИЕ УСТАНОВЛЕНО', 'СТАНЦИЯ СОЗДАЁТСЯ', 'ОПТИКА КАЛИБРУЕТСЯ', 'ЭКСПОНАТЫ СИНХРОНИЗИРУЮТСЯ'],
    enterWorld: 'НАЧАТЬ ДЕМО-ТУР',
    startDemo: 'НАЧАТЬ ДЕМО-ТУР',
    portfolio: '← ПОРТФОЛИО',
    openPortfolio: 'ОТКРЫТЬ ПОРТФОЛИО',
    beta: 'БЕТА',
    languageLabel: 'ЯЗЫК',
    demoTour: 'ДЕМО-ТУР', viewWork: 'ПОСМОТРЕТЬ РАБОТЫ', viewLiveProject: 'ОТКРЫТЬ ПРОЕКТ', noPublicDeployment: 'ПУБЛИЧНОГО ДЕПЛОЯ НЕТ', selectedWork: 'ИЗБРАННЫЕ РАБОТЫ', selectedWorkLead: 'Что я строю и поддерживаю.', stack: 'СТЕК', stackLead: 'С чем я работаю.', missionLog: 'ЖУРНАЛ РАБОТ', missionLead: 'Где выполнялась работа.', process: 'ПРОЦЕСС', processLead: 'От идеи до продакшена.', lab: 'ЛАБОРАТОРИЯ', fieldNotes: 'ПРАКТИЧЕСКИЕ ЗАМЕТКИ', contact: 'СВЯЗЬ', viewAllNotes: 'ВСЕ ЗАМЕТКИ', read: 'ЧИТАТЬ', open: 'ОТКРЫТЬ', close: 'Закрыть', returnToBay: 'ВЕРНУТЬСЯ В ЗАЛ', backToLab: 'ВЕРНУТЬСЯ В ЛАБОРАТОРИЮ', next: 'ДАЛЕЕ', selectTechnology: 'Выберите технологию.', tapToExplore: 'НАЖМИТЕ ДЛЯ ПРОСМОТРА', interact: 'ВЗАИМОДЕЙСТВОВАТЬ', dragMove: 'СВАЙП — ДВИЖЕНИЕ', swipeLook: 'СВАЙП — ОБЗОР', tapInteract: 'НАЖМИТЕ — ВЗАИМОДЕЙСТВИЕ', keyboardMove: 'W A S D ДВИЖЕНИЕ', keyboardLook: 'СВАЙП — ОБЗОР', sound: 'ЗВУК', muteAmbience: 'Выключить фоновый звук', enableAmbience: 'Включить фоновый звук', liveAt: 'АДРЕС', stackLabel: 'ТЕХНОЛОГИИ',
  },
}

const LanguageContext = createContext<{
  language: Language
  setLanguage: (language: Language) => void
  copy: LanguageCopy
  t: (key: string, fallback?: string) => string
}>({
  language: 'en',
  setLanguage: () => undefined,
  copy: copy.en,
  t: (key, fallback) => content[key]?.en || fallback || key,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  /* Every visit opens in English. A choice is kept for the rest of the tab's
     session (reloads, the blog, /world) but not across visits. */
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.sessionStorage.getItem('site-language')
    return saved === 'uz' || saved === 'ru' ? saved : 'en'
  })

  useEffect(() => {
    window.sessionStorage.setItem('site-language', language)
    window.localStorage.removeItem('site-language')
    document.documentElement.lang = language
  }, [language])

  const t = (key: string, fallback = key) => content[key]?.[language] || fallback

  return <LanguageContext.Provider value={{ language, setLanguage, copy: copy[language], t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
