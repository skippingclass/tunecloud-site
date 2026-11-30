export type Lang = 'en' | 'ru';

export const REPO_URL = 'https://github.com/skippingclass/TuneCloud';
export const GITOPS_URL = 'https://github.com/skippingclass/TuneCloud-GitOps';

export const META_TITLES: Record<Lang, string> = {
  en: 'TuneCloud — Self-Hosted Music Streaming Server',
  ru: 'TuneCloud (Танклауд) — твоя музыка. Твои правила.',
};

export const META_DESCRIPTIONS: Record<Lang, string> = {
  en: 'Self-hosted personal music streaming server with React web player, synchronized lyrics, Last.fm scrobbling, Rust scanner, and OpenSubsonic API.',
  ru: 'TuneCloud (Танклауд) — self-hosted музыкальный сервер для твоей коллекции. Веб-плеер, синхронная лирика, Last.fm, Rust-сканер и OpenSubsonic API.',
};

export interface StageView {
  id: 'home' | 'lyrics' | 'album' | 'albums' | 'queue';
  label: Record<Lang, string>;
  src: string;
  isVideo?: boolean;
  ambientRgb: string;
  caption: Record<Lang, string>;
  detail: Record<Lang, string>;
}

export const STAGE_VIEWS: StageView[] = [
  {
    id: 'home',
    label: { en: 'Home', ru: 'Главная' },
    src: '/media/home.webp',
    ambientRgb: '120 130 220',
    caption: {
      en: 'Your entire collection in one calm interface.',
      ru: 'Вся коллекция. Один чистый дом.',
    },
    detail: {
      en: 'Album spotlight, recently played releases, artists, and favorites — zero folder clutter.',
      ru: 'Главный экран, недавние релизы, артисты и избранное — без бесконечных папок.',
    },
  },
  {
    id: 'lyrics',
    label: { en: 'Lyrics', ru: 'Лирика' },
    src: '/media/lyrics.webp',
    isVideo: true,
    ambientRgb: '158 108 232',
    caption: {
      en: 'Every line in sync with the beat.',
      ru: 'Каждая строчка — в своём моменте.',
    },
    detail: {
      en: 'Real TuneCloud recording: bleood — “peeley” with Spicy Lyrics syllable sync, animated background vocals, motion artwork, and flowing ambience.',
      ru: 'Реальная запись TuneCloud: bleood — «peeley» с послоговой лирикой Spicy Lyrics, анимированными бэк-вокалами, живой обложкой и фоном.',
    },
  },
  {
    id: 'album',
    label: { en: 'Album', ru: 'Альбом' },
    src: '/media/album.webp',
    ambientRgb: '214 148 112',
    caption: {
      en: 'Multi-disc releases, credits, and crisp artwork.',
      ru: 'Многодисковые релизы, фиты и обложки.',
    },
    detail: {
      en: 'Separate Disc 1 / Disc 2 sections, clickable featured artists, format badges, and full-size cover viewer.',
      ru: 'Разделы Disc 1 / Disc 2, кликабельные фиты, бейджи форматов и просмотр обложек в полном размере.',
    },
  },
  {
    id: 'albums',
    label: { en: 'Library', ru: 'Медиатека' },
    src: '/media/albums.webp',
    ambientRgb: '98 164 196',
    caption: {
      en: 'Find any album or genre in seconds.',
      ru: 'Найди любой альбом за секунду.',
    },
    detail: {
      en: 'Instant search, multi-genre & year filters, smart sorting, and standard / compact grid density.',
      ru: 'Быстрый поиск, фильтры по жанрам и годам, сортировки и два режима плотности сетки.',
    },
  },
  {
    id: 'queue',
    label: { en: 'Queue', ru: 'Очередь' },
    src: '/media/queue.webp',
    ambientRgb: '92 178 156',
    caption: {
      en: 'You decide what plays next.',
      ru: 'Ты решаешь, что играет дальше.',
    },
    detail: {
      en: 'Drag to reorder, jump to any track, and save the active queue straight into a playlist.',
      ru: 'Перетаскивай треки, прыгай по истории очереди и сохраняй её в плейлист.',
    },
  },
];

export const AUDIO_FORMATS = ['FLAC', 'OPUS', 'MP3', 'M4A', 'OGG', 'WAV', 'AAC', 'WMA'];
export const SUBSONIC_CLIENTS = ['Feishin', 'Symfonium', 'Namida', 'Substreamer', 'Amperfy'];

export interface BentoItem {
  id: string;
  featured?: boolean;
  eyebrow?: Record<Lang, string>;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  chips?: string[];
}

export const BENTO_CAPABILITIES: BentoItem[] = [
  {
    id: 'lastfm',
    featured: true,
    eyebrow: { en: 'BUILT-IN SCROBBLER', ru: 'ВСТРОЕННЫЙ СКРОББЛЕР' },
    title: { en: 'Last.fm with a Durable Queue', ru: 'Last.fm с надёжной очередью' },
    text: {
      en: 'Connect your Last.fm account via OAuth in Settings. Scrobbles persist in PostgreSQL and retry automatically after outages — complete with custom thresholds, first-artist selection, and per-track or artist exclusion rules.',
      ru: 'Подключается через OAuth прямо в настройках. Скробблы сохраняются в PostgreSQL и переотправляются после сбоев — с порогами, выбором первого артиста и правилами коррекции/исключения треков.',
    },
    chips: ['OAuth', 'PostgreSQL Outbox', 'First Artist', 'Track Rules'],
  },
  {
    id: 'rust-scanner',
    featured: true,
    eyebrow: { en: 'RUST ENGINE + BIT-PERFECT', ru: 'RUST-ДВИЖОК + ОРИГИНАЛЬНЫЙ ЗВУК' },
    title: { en: 'Rust Scanner & Direct Audio Streaming', ru: 'Rust-сканер и прямой битрейт' },
    text: {
      en: 'A native Rust worker handles directory traversal and SHA-256 audio fingerprinting so moved or renamed files keep their IDs, playlists, and history. Dual-deck Web Audio playback delivers true 0ms gapless transitions over bit-perfect HTTP Range streams.',
      ru: 'Нативный Rust-хелпер обходит папки и считает SHA-256 аудио-фингерпринты — переименованные файлы сохраняют ID, плейлисты и историю. Двухдековый Web Audio плеер даёт бесшовные переходы 0мс поверх прямого битрейта с HTTP Range.',
    },
    chips: ['Rust Binary', 'SHA-256 Fingerprints', 'Web Audio Gapless', 'Zero Transcode'],
  },
  {
    id: 'multidisc',
    title: { en: 'Multi-Disc & Tag Editing', ru: 'Многодисковые альбомы и теги' },
    text: {
      en: 'Clean Disc 1 / Disc 2 grouping with disc subtitles, plus optional built-in tag editing for all 8 supported audio formats.',
      ru: 'Разделение дисков с названиями (Disc 1 / Disc 2) и опциональный редактор тегов для всех 8 аудиоформатов.',
    },
  },
  {
    id: 'search',
    title: { en: 'Smart Search & Bulk Selection', ru: 'Умный поиск и мультивыбор' },
    text: {
      en: 'Punctuation-insensitive search across tracks, albums, and featured artists. Select ranges with Shift or Ctrl / ⌘ and act via right-click menus.',
      ru: 'Поиск без привязки к знакам препинания по трекам, альбомам и фит-артистам. Диапазоны через Shift / Ctrl / ⌘ и контекстное меню по ПКМ.',
    },
  },
  {
    id: 'history',
    title: { en: 'Personal History & Favorites', ru: 'История и избранное' },
    text: {
      en: 'Track every listen — even tracks on repeat all night — alongside liked songs, albums, artists, and custom playlists.',
      ru: 'Личный таймлайн прослушиваний, лайки на треки, альбомы и артистов, и собственные плейлисты.',
    },
  },
  {
    id: 'pwa-multiuser',
    title: { en: 'Multi-User & Installable PWA', ru: 'Мультиаккаунт и PWA' },
    text: {
      en: 'Isolated accounts with admin controls, sleep timer, session restore, and one-click PWA install on desktop, iOS, and Android.',
      ru: 'Отдельные аккаунты с ролью админа, таймер сна, восстановление позиции и установка как PWA на ПК и телефон.',
    },
  },
];

export interface InfraStep {
  id: string;
  number: string;
  title: string;
  subtitle: Record<Lang, string>;
  summary: Record<Lang, string>;
  tags: string[];
}

export const INFRA_STEPS: InfraStep[] = [
  {
    id: 'ci',
    number: '01',
    title: 'GitHub Actions',
    subtitle: { en: 'Rust + Node + Postgres CI', ru: 'Проверки Rust, Node и PG' },
    summary: {
      en: 'Every PR and push runs cargo fmt/clippy/test, 190+ server tests against PostgreSQL (both Rust and JS scanner engines), Alpine container parity checks, and client build verification.',
      ru: 'На каждый PR и пуш гоняются cargo fmt/test, 190+ серверных тестов с PostgreSQL (Rust и JS движки), проверка Alpine-образа и сборка фронтенда.',
    },
    tags: ['cargo test', 'PostgreSQL CI', 'Alpine Parity', 'Vite Build'],
  },
  {
    id: 'docker',
    number: '02',
    title: 'Docker + GHCR',
    subtitle: { en: 'Multi-stage hardened images', ru: 'Multi-stage образы в GHCR' },
    summary: {
      en: 'Server builds compile the Rust scanner in a Rust/Alpine stage and ship only the lean Node 22 + tini runtime running as non-root UID 1000, tagged with latest and commit SHA.',
      ru: 'Многоступенчатая сборка компилирует Rust-сканер отдельно и упаковывает лёгкий non-root рантайм Node 22 + tini (UID 1000) с тегами latest и SHA.',
    },
    tags: ['Node 22 Alpine', 'Non-root UID 1000', 'GHCR', 'tini'],
  },
  {
    id: 'k8s',
    number: '03',
    title: 'k3s + Argo CD',
    subtitle: { en: 'Automated GitOps delivery', ru: 'Автодеплой через GitOps' },
    summary: {
      en: 'CI automatically updates image tags in TuneCloud-GitOps. Argo CD reconciles Helm manifests into Kubernetes with persistent storage for Postgres, music, and cached covers.',
      ru: 'CI обновляет теги образов в TuneCloud-GitOps, а Argo CD раскатывает Helm-чарты в k3s с постоянными томами для БД, музыки и кэша обложек.',
    },
    tags: ['Helm Charts', 'Argo CD', 'Traefik Ingress', 'StatefulSet PG'],
  },
  {
    id: 'observability',
    number: '04',
    title: 'Observability',
    subtitle: { en: 'Prometheus + Grafana', ru: 'Prometheus и Grafana' },
    summary: {
      en: 'Built-in /api/health liveness, /api/ready DB readiness probes, and /metrics Prometheus exporter tracking active audio streams, bytes transferred, library size, and scan durations.',
      ru: 'Готовые пробы /api/health и /api/ready плюс /metrics для Prometheus: активные стримы, трафик, размер библиотеки и время сканов.',
    },
    tags: ['/api/health', '/api/ready', '/metrics', 'Grafana Dashboards'],
  },
];

export interface SetupStep {
  name: Record<Lang, string>;
  label: Record<Lang, string>;
  text: Record<Lang, string>;
  code: string;
}

export const DOCKER_STEPS: SetupStep[] = [
  {
    name: { en: 'Clone repository', ru: 'Забери исходники' },
    label: { en: '01 / CLONE & TEMPLATE', ru: '01 / ИСХОДНИКИ И ШАБЛОН' },
    text: {
      en: 'Clone the repository and create your local .env from the template.',
      ru: 'Склонируй репозиторий и создай локальный .env из шаблона.',
    },
    code: 'git clone https://github.com/skippingclass/TuneCloud.git\ncd TuneCloud\ncp .env.example .env',
  },
  {
    name: { en: 'Configure .env', ru: 'Настрой .env' },
    label: { en: '02 / MUSIC & SECRETS', ru: '02 / МУЗЫКА И СЕКРЕТЫ' },
    text: {
      en: 'Point MUSIC_DIR to your library and set your Postgres & admin passwords (JWT_SECRET auto-generates on first boot if left blank).',
      ru: 'Укажи путь в MUSIC_DIR и пароли Postgres и админа (JWT_SECRET сгенерируется сам при первом запуске, если оставить пустым).',
    },
    code: '# Required values in .env:\nMUSIC_DIR=/absolute/path/to/music\nPOSTGRES_PASSWORD=change-me-db-password\nADMIN_PASSWORD=change-me-admin-password\n\n# Optional (auto-generated in Postgres if omitted):\n# JWT_SECRET=$(openssl rand -hex 32)\n# SPICY_LYRICS_API_KEY=sl_sk_...',
  },
  {
    name: { en: 'Launch & scan', ru: 'Запусти и слушай' },
    label: { en: '03 / DOCKER COMPOSE UP', ru: '03 / ЗАПУСК КОНТЕЙНЕРОВ' },
    text: {
      en: 'Start the stack with Docker Compose, sign in as admin, and run your first library scan.',
      ru: 'Подними стек через Docker Compose, войди под админом и запусти сканирование.',
    },
    code: 'docker compose up -d\n\n# Open Web UI & OpenSubsonic API on the same port:\n# http://YOUR_SERVER:APP_PORT',
  },
];

export const HELM_STEPS: SetupStep[] = [
  {
    name: { en: 'Clone GitOps charts', ru: 'Забери Helm-чарты' },
    label: { en: '01 / GITOPS REPOSITORY', ru: '01 / GITOPS-РЕПОЗИТОРИЙ' },
    text: {
      en: 'Helm charts and Kubernetes manifests live in the companion TuneCloud-GitOps repository.',
      ru: 'Helm-чарты и Kubernetes-манифесты вынесены в отдельный репозиторий TuneCloud-GitOps.',
    },
    code: 'git clone https://github.com/skippingclass/TuneCloud-GitOps.git\ncd TuneCloud-GitOps',
  },
  {
    name: { en: 'Install into cluster', ru: 'Установи в кластер' },
    label: { en: '02 / HELM INSTALL', ru: '02 / УСТАНОВКА HELM' },
    text: {
      en: 'Deploy TuneCloud into its own namespace with your target cluster secrets and storage values.',
      ru: 'Разверни TuneCloud в отдельный namespace с секретами и томами твоего кластера.',
    },
    code: 'helm install tunecloud ./tunecloud \\\n  --namespace tunecloud \\\n  --create-namespace',
  },
];

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      en: 'Is TuneCloud a streaming service with a built-in catalog?',
      ru: 'Это стриминг с готовым каталогом музыки?',
    },
    a: {
      en: 'No — TuneCloud streams your own audio files stored on your server, NAS, or VPS. It indexes your folders into a private web player and OpenSubsonic API without modifying your directory layout.',
      ru: 'Нет — TuneCloud (Танклауд) работает только с твоими аудиофайлами на твоём сервере, NAS или VPS. Он индексирует папки в быстрый приватный плеер и OpenSubsonic API, не трогая структуру файлов.',
    },
  },
  {
    q: {
      en: 'Do I need Kubernetes to run it?',
      ru: 'Нужен ли Kubernetes для запуска?',
    },
    a: {
      en: 'Not at all. A single `docker compose up -d` is enough for home servers and VPS setups. Kubernetes, Helm, Argo CD, and Grafana are optional for cluster deployments.',
      ru: 'Вовсе нет. Для домашнего сервера или VPS достаточно одного `docker compose up -d`. Kubernetes, Helm, Argo CD и Grafana — опциональная часть для кластерного GitOps.',
    },
  },
  {
    q: {
      en: 'What about audio quality and transcoding?',
      ru: 'Как обстоят дела с качеством звука и транскодированием?',
    },
    a: {
      en: 'TuneCloud serves original source files bit-for-bit over HTTP 206 Range requests for instant seeking. There is no lossy server-side transcoding.',
      ru: 'Сервер отдаёт исходный файл бит-в-бит с поддержкой HTTP 206 Range для мгновенной перемотки. Серверного транскодирования нет, качество полностью равно оригиналу.',
    },
  },
  {
    q: {
      en: 'Which desktop and mobile Subsonic apps work with TuneCloud?',
      ru: 'Какие Subsonic-клиенты работают с TuneCloud?',
    },
    a: {
      en: 'TuneCloud implements OpenSubsonic 1.16.1 and works with clients like Feishin, Symfonium, Namida, Substreamer, and Amperfy — sharing the same URL, credentials, playlists, favorites, and cached lyrics.',
      ru: 'TuneCloud поддерживает OpenSubsonic 1.16.1 и работает с Feishin, Symfonium, Namida, Substreamer и Amperfy — по тому же адресу и аккаунту, с общими плейлистами, избранным и кэшем лирики.',
    },
  },
  {
    q: {
      en: 'How do synchronized lyrics and Last.fm work?',
      ru: 'Как работают синхронная лирика и Last.fm?',
    },
    a: {
      en: 'Lyrics resolve with customizable per-user priority from local .lrc/.txt files, embedded tags, Spicy Lyrics API (syllable bloom, animated background vocals & interlude dots), lrc.red, and LRCLIB, cached in PostgreSQL. Last.fm connects per user via OAuth in Settings with a durable retry queue.',
      ru: 'Тексты подтягиваются с настраиваемым приоритетом из локальных .lrc/.txt, встроенных тегов, Spicy Lyrics API (послоговой bloom, анимированные бэк-вокалы и точки на паузах), lrc.red и LRCLIB с кэшем в PostgreSQL. Last.fm подключается через OAuth в настройках и хранит очередь скробблов в БД.',
    },
  },
  {
    q: {
      en: 'Is TuneCloud open source?',
      ru: 'Исходный код полностью открыт?',
    },
    a: {
      en: 'Yes. Both frontend, Fastify backend, Rust scanner helper, and Helm GitOps charts are open source under GPL v3.0 on GitHub.',
      ru: 'Да. Весь код — React-клиент, бэкенд на Fastify, Rust-сканер и Helm-чарты — открыт на GitHub под лицензией GPL v3.0.',
    },
  },
];
