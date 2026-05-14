# Mimari Doküman — AetherRetro

## Genel Bakış

AetherRetro, sprint retrospektiflerini gamification ile güçlendiren bir pixel-RPG uygulamasıdır. Uygulama Next.js 16 App Router üzerine inşa edilmiş olup, istemci tarafında Zustand state management, sunucu tarafında Supabase v3 veritabanı ve Anthropic Claude AI entegrasyonu kullanmaktadır.

## Katmanlı Mimari

```
┌────────────────────────────────────────┐
│            Tarayıcı (Client)           │
│  ┌──────────┐ ┌──────────┐ ┌────────┐ │
│  │ Zustand   │ │ React    │ │ Motion │ │
│  │ Stores    │ │ Comps    │ │ Anim.  │ │
│  └─────┬────┘ └─────┬────┘ └───┬────┘ │
│        └─────────────┴──────────┘      │
└────────────────┬───────────────────────┘
                 │ HTTP / WebSocket
┌────────────────┴───────────────────────┐
│          Next.js 16 App Router         │
│  ┌──────────────┐  ┌────────────────┐  │
│  │ Server Comp. │  │ API Routes     │  │
│  │ (SSR Pages)  │  │ /api/ai-extract│  │
│  └──────────────┘  └───────┬────────┘  │
└────────────────────────────┬───────────┘
                 │           │
       ┌─────────┘           └─────────┐
       ▼                               ▼
┌──────────────┐               ┌───────────────┐
│  Supabase v3 │               │ Anthropic API │
│  (DB, Auth,  │               │ claude-sonnet │
│   Presence)  │               │    -4-6       │
└──────────────┘               └───────────────┘
```

## State Management

Tüm client-side state Zustand store'larında yönetilir. Store'lar `"use client"` direktifi ile işaretlidir ve Server Component'lerde import edilmez.

### Store'lar

| Store | Sorumluluk |
|-------|-----------|
| `useUserStore` | Oyuncu profili, avatar state, gold, XP, level |
| `useTaskStore` | Görev CRUD, kategoriye göre filtreleme, abandoned görevler |
| `useGameStore` | UI phase yönetimi, scroll state, shred/print aksiyonları |

### State Akışı

```
Kullanıcı Input → BottomChatBar → /api/ai-extract (Claude AI)
    → AIExtractResult → useTaskStore.addTask()
    → useUserStore.updateAvatar() → PixelAvatar animasyon
```

## Routing (App Router)

| Route | Açıklama |
|-------|----------|
| `/` | Ana sayfa — `/office`'e redirect |
| `/office` | Ana oyun görünümü (ofis, avatar, collection boxes) |
| `/arcade` | Mini oyunlar (stub) |
| `/graveyard` | Terkedilmiş görevlerin hayalet görünümü |
| `/api/ai-extract` | POST — Claude AI ile retro note sınıflandırma |

## Component Hiyerarşisi

```
Layout (Server)
├── Header (Client) — Navigasyon, XP bar, gold sayacı
├── Sidebar (Client) — Quest listesi, hızlı erişim
└── Page Content
    ├── OfficeBackground — Pixel-art ofis arka planı
    ├── PixelAvatar — State-based animasyonlu avatar
    ├── CollectionBoxes — Good/Bad/Better kutuları
    ├── QuestLog — Parchment scroll görev paneli
    ├── ScrollOverlay — Tam ekran retro inceleme
    └── BottomChatBar — AI-powered input bar
```

## Animasyon Sistemi

Avatar animasyonları CSS keyframe'leri ile yapılır. Avatar state'i `useUserStore`'dan okunur ve ilgili CSS class'ı uygulanır:

| State | CSS Class | Tetikleyici |
|-------|-----------|------------|
| `sweating` | `.animate-sweat` | `pending_tasks > 3` |
| `panicking` | `.animate-panic` | Görev `due_date < 24h` |
| `efficient` | `.animate-aura` | Tüm görevler tamamlanmış |
| `typing` | `.animate-typing-dots` | Chat bar'a odaklanma |

Görev tamamlama rituali: `startShred(id)` → 500ms `.animate-shred` → `completeTask(id)`

## Veritabanı (Supabase v3)

Ana tablolar:
- **users**: id, username, avatar_state, coordinates, gold, level, xp
- **tasks**: id, title, status, category, sentiment, assignee_id, due_date, tags, xp_reward
- **retro_sessions**: id, name, phase, created_by, timer_end

## AI Entegrasyonu

`/api/ai-extract` endpoint'i Anthropic SDK üzerinden `claude-sonnet-4-6` modelini kullanır:

1. Kullanıcı chat bar'a retro notunu yazar
2. POST isteği `/api/ai-extract`'a gönderilir
3. Claude AI notu analiz eder: kategori, sentiment, başlık, etiketler, XP ödülü
4. Sonuç Zustand store'a eklenir ve avatar animasyonu tetiklenir

## Güvenlik

- API anahtarları `.env.local`'de saklanır, client'a expose edilmez
- Supabase RLS (Row Level Security) ile veri erişim kontrolü
- Server-side API route'ları ile Claude API çağrıları korunur
