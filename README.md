# 🎮 AetherRetro — Pixel-RPG Retrospective Engine

> Sprint retrospektiflerini unutulmaz bir pixel-RPG deneyimine dönüştüren gerçek zamanlı retrospektif ve aksiyon takip uygulaması.

**AetherRetro**, ekiplerin retrospektif toplantılarını gamification ile güçlendirir. Takım üyeleri pixel-art avatarlarla bir sanal ofiste buluşur, retro notlarını AI ile kategorize eder ve aksiyonları "Visual Accountability" sistemiyle takip eder — görevleri ihmal eden avatarlar terler, panik yapar; tamamlayanlar ise aura kazanır.

---

## 📸 Ekran Görüntüleri

<!-- Ekran görüntülerini public/ klasörüne ekleyip aşağıdaki yolları güncelleyin -->
| Ofis Görünümü | Quest Log | Graveyard |
|---|---|---|
| ![Office](public/screenshots/office.png) | ![QuestLog](public/screenshots/questlog.png) | ![Graveyard](public/screenshots/graveyard.png) |

---

## 🚀 Özellikler

- **AI-Powered Kategorizasyon**: Retro notları Claude AI ile otomatik olarak Good / Bad / Better kategorilerine ayrılır
- **Pixel-RPG Avatarlar**: Görev durumuna göre animasyonlu avatar state (idle, typing, walking, sweating, panicking, efficient)
- **Visual Accountability**: Bekleyen görevler avatarın stres seviyesini artırır, tamamlanan görevler XP ve gold kazandırır
- **Shredder Rituali**: Görev tamamlandığında parçalama animasyonu
- **Graveyard**: 2+ sprint ihmal edilen görevler "hayalet" olarak mezarlıkta belirir
- **Quest Log**: Parchment scroll tarzında görev paneli
- **Gamification**: XP, Gold, Level sistemi

---

## 🛠 Teknoloji Stack

| Katman | Teknoloji |
|--------|-----------|
| Framework | **Next.js 16** (App Router, Server Actions) |
| Styling | **Tailwind CSS v4** (CSS-based config, pixel-art teması) |
| State Management | **Zustand** (client-only stores) |
| Database | **Supabase v3** (Real-time, Auth, Presence) |
| AI | **Anthropic Claude claude-sonnet-4-6** (retro note analizi) |
| Animations | **Motion (Framer Motion v12+)** (avatar, task animasyonları) |
| PDF Export | **jsPDF** (sprint özet raporu) |
| Fonts | **Space Mono** (pixel UI) + **Plus Jakarta Sans** (body) |
| Language | **TypeScript 5** |

---

## 🤖 Kullanılan AI Araçları & Modeller

| Araç | Kullanım Alanı | Model/Versiyon |
|------|----------------|----------------|
| **GitHub Copilot** | Kod yazımı, agent modu ile geliştirme | Claude Opus 4.6 (Copilot Agent) |
| **Claude Code** | Mimari tasarım, çoklu agent workflow | Claude claude-sonnet-4-6 |
| **Anthropic API** | Runtime AI — retro note sınıflandırma | `claude-sonnet-4-6` |
| **Figma MCP** | Tasarım → kod dönüşümü | Figma MCP Server |

### MCP (Model Context Protocol) Sunucuları

- **Figma MCP Server** — Figma tasarımlarını okuma ve kod üretimi için
- **Nx MCP Server** — Monorepo workspace yönetimi (mevcut)
- **GitKraken MCP** — Git operasyonları, branch yönetimi, PR işlemleri

### AI Agent Yapılandırma Dosyaları

| Dosya | Açıklama |
|-------|----------|
| `CLAUDE.md` | Claude Code için proje bağlamı, mimari bilgi ve komutlar |
| `AGENTS.md` | Next.js agent kuralları |
| `Project.md` | Multi-agent iş akışı planı ve görev dağılımı |
| `.github/copilot-instructions.md` | GitHub Copilot için proje-specifik talimatlar |
| `docs/AI_SETUP.md` | AI entegrasyon detayları ve prompt mimarisi |

---

## 📁 Proje Yapısı

```
src/
├── app/
│   ├── office/           # Ana oyun görünümü (varsayılan rota)
│   ├── arcade/           # Mini oyunlar (stub)
│   ├── graveyard/        # Terkedilmiş görevler (hayalet olarak)
│   └── api/ai-extract/   # Claude API: retro notu → Task sınıflandırma
├── components/
│   ├── layout/           # Header, Sidebar (Client Components)
│   ├── game/             # PixelAvatar, OfficeBackground, CollectionBoxes
│   ├── panels/           # QuestLog, ScrollOverlay
│   └── chat/             # BottomChatBar (AI-powered input)
├── store/
│   ├── useUserStore      # Oyuncu profili, avatar state, gold/XP
│   ├── useTaskStore      # Görev CRUD, kategoriye göre filtreleme
│   └── useGameStore      # UI phase, scroll state, shred/print
├── lib/
│   └── supabase/         # Browser & server client yapılandırması
└── types/
    └── index.ts          # Paylaşılan TypeScript interface'leri
```

---

## ⚡ Kurulum

### Gereksinimler

- Node.js 20+
- npm / yarn / pnpm
- Supabase hesabı
- Anthropic API anahtarı

### 1. Repoyu klonlayın

```bash
git clone https://github.com/<kullanıcı>/aetherretro.git
cd aetherretro
```

### 2. Bağımlılıkları kurun

```bash
npm install
```

### 3. Ortam değişkenlerini ayarlayın

```bash
cp .env.example .env.local
```

`.env.local` dosyasını kendi değerlerinizle doldurun:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ANTHROPIC_API_KEY=sk-ant-your-api-key
```

### 4. Geliştirme sunucusunu başlatın

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresine gidin.

### Diğer Komutlar

```bash
npm run build     # Production build
npm run lint      # ESLint kontrolü
npm run start     # Production sunucu
```

---

## 🎮 Kullanım

1. **Ofise girin** — Pixel avatarınız sanal ofiste otomatik olarak belirir
2. **Chat bar'a yazın** — Retro notunuzu yazın (avatar "typing" state'e geçer)
3. **Enter'a basın** — Claude AI notu kategorize eder, avatar Collection Box'a yürür
4. **Quest Log'u takip edin** — Görevlerinizi parchment scroll'da görün
5. **Görev tamamlayın** — Shredder animasyonuyla kutlama + XP kazanın
6. **Graveyard'ı ziyaret edin** — İhmal edilen görevlerin hayaletlerini görün

---

## 📖 Dokümantasyon

Detaylı dokümantasyon `docs/` klasöründe bulunmaktadır:

- [`docs/AI_SETUP.md`](docs/AI_SETUP.md) — AI entegrasyon detayları, prompt yapısı
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Teknik mimari ve tasarım kararları
- [`docs/DEVELOPMENT_PHASES.md`](docs/DEVELOPMENT_PHASES.md) — Geliştirme fazları ve süreç

---

## 🎨 Tasarım

Figma tasarım dosyası: [AetherRetro Figma](https://www.figma.com/design/nFb44u9hi7j7IzRpKkodGk/Untitled?node-id=16-2)

### Renk Paleti

| Değişken | Renk | Kullanım |
|----------|------|----------|
| `--pixel-gold` | `#ffd700` | Vurgu, XP göstergeleri |
| `--pixel-dark` | `#131314` | Ana arka plan |
| `--scroll-bg` | `#fdf5e6` | Scroll/parchment arka plan |
| `--scroll-border` | `#d2b48c` | Scroll kenar çizgileri |

---

## 📄 Lisans

MIT
