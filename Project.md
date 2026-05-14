# 🎮 PROJECT: AetherRetro (2026 Hackathon Edition)
**Concept:** A Real-time Pixel-RPG Retrospective & Action Persistence Engine.
**Goal:** Solve the "Forgotten Actions" problem via "Visual Accountability."
 
---
 
## 👥 THE MULTI-AGENT SQUAD (Orchestration Logic)
*To maximize token efficiency, operate in a **"Single-Agent Active"** mode. After each phase, generate a `STATE_CHECKPOINT.md` and pass it to the next agent.*
 
1. **🧠 THE ANALYST (Logic & Persistence Architect)**
   - Defines the "Retro Game Loop" and the "Visual Empathy" state machine.
2. **🎨 THE DESIGNER (Pixel & Motion UI)**
   - Sets the 8-bit aesthetic (Tailwind v4) and coordinate-based isometric grid.
3. **⚙️ THE BACKEND DEV (Infrastructure & AI)**
   - Manages Supabase v3 (Real-time), Claude 4 API routes, and PDF services.
4. **💻 THE FRONTEND DEV (Animation & Sync)**
   - Implements Zustand state, Motion animations, and avatar pathfinding.
5. **🔍 THE CODE REVIEWER (Compliance & Quality)**
   - Ensures all hackathon deliverables (README, docs, etc.) are present and optimized.
 
---
 
## 🛠 TECH STACK (2026 Standards)
- **Framework:** Next.js 15+ (App Router, Server Actions)
- **Real-time DB:** Supabase v3 (Presence, Real-time DB, Auth)
- **State:** Zustand (High-frequency movement & state syncing)
- **Styling:** Tailwind CSS v4 (Pixel-art theme & Custom utilities)
- **Animations:** Motion (Framer Motion v12+) for path-based movement.
- **AI Models:** Claude 4 / 4.5 Sonnet (Optimized via Agentic Workflow).
- **PDF Export:** `jspdf-next` for the "Retro Printer."
 
---
 
## 🕹️ CORE GAME MECHANICS & LOGIC
 
### 1. The Interaction Loop
- **Typing:** When focused on the 'Command Bar', show a "..." bubble above the avatar.
- **Submission:** On 'Enter', AI extracts the category. The avatar stands up and walks to the corresponding **Collection Box** (Good/Bad/Better) to drop a scroll.
- **Review Phase:** Timer ends -> Global "Parchment Scroll" overlay opens for team voting.
- **Assignment:** Moderator clicks whiteboard items -> Assigns an owner -> Task appears in the owner's **Action Inventory (Backpack)**.
 
### 2. Visual Accountability (The X-Factor)
- **Sweat Animation:** Triggered if `user.pending_tasks > 3`.
- **Panic Pacing:** Triggered if a task is due in `< 24h`.
- **Efficiency Aura:** High-speed lines if tasks are completed early.
- **The Graveyard:** Tasks abandoned for >2 sprints appear as "Ghosts" in the outdoor graveyard.
 
### 3. Interactive Rituals
- **The Shredder:** Marking a task as 'Done' triggers a shredding animation with a celebratory sound/vfx.
- **The Printer:** Finalizing the session triggers the "Office Printer" animation, downloading a PDF summary of all actions.
 
---
 
## 📉 TOKEN EFFICIENCY PROTOCOL (Handoff)
**Objective:** Maintain sharp focus and low costs.
- After every agent phase, create/update `STATE_CHECKPOINT.md`:
  - `STATUS`: Current progress.
  - `TYPES`: Essential TS interfaces/DB schemas.
  - `NEXT`: Atomic instructions for the next agent.
- **Constraint:** Do not re-read the entire codebase; only relevant files for the current task.
 
---
 
## 🚀 EXECUTION WORKFLOW
 
### Step 1: Foundation (Analyst ➡️ Backend)
- **Task:** Initialize Supabase v3 schema for `users` (id, avatar_state, coordinates) and `actions` (id, title, status, assignee_id, due_date, sentiment).
- **Deliverable:** Working DB schema and Next.js 15 scaffold.
 
### Step 2: The World (Designer ➡️ Frontend)
- **Task:** Create the Isometric Office Grid (CSS/Div based for speed). Implement the `PixelAvatar` component with state-based animations (Sitting, Walking, Sweating).
- **Deliverable:** Real-time synced movement via Zustand & Supabase Presence.
 
### Step 3: Intelligence (Backend ➡️ Frontend)
- **Task:** Implement `/api/ai-extract` using Claude 4. Integrate "Visual Stress" logic where task data influences avatar animations.
- **Deliverable:** AI-powered note categorization and dynamic "Panic/Sweat" states.
 
### Step 4: Rituals & Compliance (Reviewer)
- **Task:** Build The Shredder, The Printer (PDF), and generate all required docs:
  - `README.md` (Vision, Tech Stack, MCP List)
  - `docs/AI_SETUP.md` (Agentic workflow documentation)
  - `docs/PROMPTS.md` (Prompt library)
  - `.env.example`
- **Deliverable:** Final repo submission for Hackathon.
 
---
 
## ⚡ START COMMAND
"Agents, the Prompt Sprint Hackathon has started. **Analyst**, initiate Phase 1 by defining the State Machine and hand it over to **Backend**. Follow the **Token Efficiency Protocol**: Generate the logic, write the checkpoint, and wait for confirmation."

## Design Figma Link

https://www.figma.com/design/nFb44u9hi7j7IzRpKkodGk/Untitled?node-id=16-2&t=MovlZQURetUDALba-4