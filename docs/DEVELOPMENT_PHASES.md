# Geliştirme Fazları — AetherRetro

## Genel Bakış

Proje, multi-agent workflow prensibiyle 4 ana fazda geliştirilmiştir. Her faz sonunda bir checkpoint oluşturularak bir sonraki faza aktarılmıştır.

---

## Faz 1: Temel Altyapı (Foundation)

**Sorumlu Agent**: Analyst → Backend Dev

### Yapılanlar
- Next.js 16 App Router projesi oluşturuldu (`src/` directory yapısı)
- TypeScript interface'leri tanımlandı (`src/types/index.ts`)
  - `User`, `Task`, `RetroSession`, `AvatarState`, `CollectionBox`, `AIExtractResult`
- Supabase v3 entegrasyonu kuruldu
  - `src/lib/supabase/client.ts` — browser client
  - `src/lib/supabase/server.ts` — server client (next/headers cookies)
- Temel routing yapısı: `/office`, `/arcade`, `/graveyard`

### Teknoloji Kararları
- **Zustand** tercih edildi (Redux'a göre daha minimal, Jotai'ye göre daha çok kontrol)
- **Tailwind CSS v4** kullanıldı (CSS-based config, `@theme inline` bloğu)
- **App Router** Server/Client Component ayrımı kesin tutuldu

---

## Faz 2: Pixel Dünyası (The World)

**Sorumlu Agent**: Designer → Frontend Dev

### Yapılanlar
- Pixel-art ofis arka planı (`OfficeBackground` component)
- `PixelAvatar` component — state-based animasyonlar:
  - idle, typing, walking, sweating, panicking, celebrating, efficient
- CSS keyframe animasyonları (`globals.css`):
  - `.animate-sweat`, `.animate-panic`, `.animate-aura`, `.animate-shred`, `.animate-float`
- Collection Boxes (Good / Bad / Better) — avatar yürüyerek scroll bırakır
- Renk paleti ve tipografi sistemi:
  - `Space Mono` (pixel/mono UI)
  - `Plus Jakarta Sans` (body text)
  - Altın-kahverengi parchment teması

### Tasarım Kaynağı
- Figma tasarım dosyasından referans alınarak uygulandı
- Figma MCP Server ile doğrudan tasarım → kod dönüşümü yapıldı

---

## Faz 3: Zeka Katmanı (Intelligence)

**Sorumlu Agent**: Backend Dev → Frontend Dev

### Yapılanlar
- `/api/ai-extract` API route — Claude `claude-sonnet-4-6` entegrasyonu
  - Input: `{ text: string }` — ham retro notu
  - Output: `{ category, sentiment, title, tags, xp_reward }`
  - System prompt ile JSON-only yanıt formatı
- Visual Stress Logic implementasyonu:
  - `pending_tasks > 3` → avatar sweating
  - `due_date < 24h` → avatar panicking
  - Tüm görevler tamam → avatar efficient aura
- Zustand store entegrasyonu:
  - `useTaskStore` — görev ekleme, durumu güncelleme, kategori filtreleme
  - `useUserStore` — avatar state, XP/gold güncellemesi
  - `useGameStore` — UI phase yönetimi

### Chat → AI → Avatar Akışı
```
BottomChatBar (typing) → Enter → POST /api/ai-extract
    → Claude analiz → AIExtractResult
    → addTask() → avatar walks to CollectionBox
    → XP reward → level check
```

---

## Faz 4: Ritüeller & Teslim (Rituals & Compliance)

**Sorumlu Agent**: Code Reviewer

### Yapılanlar
- **Shredder Rituali**: Görev tamamlandığında `startShred(id)` → `.animate-shred` (500ms) → `completeTask(id)`
- **QuestLog Paneli**: Parchment scroll görünümünde görev listesi
- **ScrollOverlay**: Tam ekran retro inceleme ekranı
- **Graveyard**: 2+ sprint ihmal edilen görevlerin hayalet listesi
- **Header & Sidebar**: XP bar, gold, navigasyon

### Dokümantasyon & Teslim
- `README.md` — Kapsamlı proje açıklaması
- `docs/AI_SETUP.md` — AI entegrasyon detayları
- `docs/ARCHITECTURE.md` — Teknik mimari
- `docs/DEVELOPMENT_PHASES.md` — Bu dosya
- `.env.example` — Ortam değişkenleri şablonu
- `CLAUDE.md` — Claude Code agent yapılandırması
- `AGENTS.md` — Next.js agent kuralları
- `.github/copilot-instructions.md` — Copilot agent talimatları

---

## Geliştirme Araçları & Süreç

### Kullanılan AI Araçları
- **GitHub Copilot (Agent Mode)** — Ana geliştirme asistanı
- **Claude Code** — Mimari kararlar ve multi-agent orchestration
- **Anthropic API (Runtime)** — Retro note sınıflandırma

### MCP Sunucuları
- Figma MCP — Tasarım → kod
- GitKraken MCP — Git workflow
- Nx MCP — Workspace yönetimi

### Token Efficiency Protocol
Her agent fazı sonunda `STATE_CHECKPOINT` oluşturularak:
- Mevcut ilerleme durumu
- Gerekli TypeScript tipleri / DB şemaları
- Sonraki faz için atomik talimatlar aktarılmıştır
