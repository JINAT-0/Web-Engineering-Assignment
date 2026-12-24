# StudyMate – University Student Task Management System

> **Plan Smart. Study Better. Stay Ahead.**

A full-stack, responsive dynamic web application built for a university Web Engineering course assignment. StudyMate helps university students manage academic tasks, track assignment and exam deadlines, prioritize coursework, and monitor real progress powered by **Next.js**, **TypeScript**, **Tailwind CSS**, and **Supabase PostgreSQL**.

---

## 1. Project Introduction

University students frequently juggle lectures, assignments, lab reports, quizzes, projects, and exams across multiple courses. StudyMate provides a clean, modern SaaS-style workspace where each student maintains a private, database-backed list of academic tasks with deadlines, priorities, categories, and completion statuses.

## 2. Problem Statement

Students often forget upcoming assignments, miss submission deadlines, or scatter tasks across messaging apps and paper notes. Existing generic note apps lack structured academic tracking such as priority levels, deadline sorting, overdue detection, and real-time completion statistics.

## 3. Project Objectives

- Provide secure email/password authentication (registration, login, logout, protected routes).
- Implement complete database-backed **CRUD** operations (Create, Read, Update, Delete) using PostgreSQL.
- Compute real-time dashboard statistics (total, pending, completed, overdue, completion rate) directly from database records.
- Offer practical search, filtering (status, priority, category), and deadline sorting.
- Enforce strict per-user data isolation using **Supabase Row Level Security (RLS)**.
- Deliver a responsive, accessible UI built with reusable React/TypeScript components.

---

## 4. Technologies Used

| Layer | Technology |
| --- | --- |
| Frontend Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript (strict mode) |
| Styling & Icons | Tailwind CSS v4, Lucide React |
| Backend Logic | Next.js Server Actions |
| Validation | Zod (server & client validation) |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth (`@supabase/supabase-js`, `@supabase/ssr`) |

---

## 5. Key Features

- **Landing Page (`/`)**: Hero section with AI-generated workspace illustration, features grid, how-it-works section with workflow visual, navigation, and footer.
- **Authentication (`/register`, `/login`)**: Form validation, show/hide password toggle, friendly error messages, session cookies via `@supabase/ssr`, and middleware route protection.
- **Live Dashboard (`/dashboard`)**: Welcome message with student name, total/pending/completed/overdue stat cards, completion progress bar, upcoming deadlines, and recent tasks—all loaded from PostgreSQL.
- **All Tasks (`/tasks`)**: Responsive task cards, search by title, filter by status (including Overdue), priority, and category, sort by deadline or newest, quick mark completed toggle, edit link, and delete confirmation dialog.
- **Add & Edit Task (`/tasks/add`, `/tasks/edit/[id]`)**: Reusable `TaskForm` component supporting title, description, category, deadline, priority (`High`, `Medium`, `Low`), and status (`Pending`, `In Progress`, `Completed`).
- **Profile & Categories (`/profile`)**: Update display name, view Supabase Auth metadata, add/remove personal academic categories, and log out.
- **UX Polish**: Toast notifications, loading skeletons, AI-generated empty-state illustration, confirmation dialogs, accessible contrast, and responsive desktop sidebar + mobile drawer.

---

## 6. Reusable Component Architecture

- `src/components/ui/` — `Button`, `Input`, `Textarea`, `Select`, `Card`, `Badge`, `Modal`, `ConfirmDialog`, `Toast`, `EmptyState`, `LoadingSpinner`, `Skeleton`, `ProgressBar`, `Avatar`
- `src/components/layout/` — `Logo`, `Navbar`, `Footer`, `Sidebar`, `AppShell`
- `src/components/auth/` — `AuthShell`, `LoginForm`, `RegisterForm`
- `src/components/dashboard/` — `StatCard`, `ProgressOverview`, `UpcomingDeadlines`, `RecentTasksList`
- `src/components/tasks/` — `TaskForm`, `TaskCard`, `TaskList`, `TaskFilters`, `PriorityBadge`, `StatusBadge`
- `src/components/profile/` — `ProfileForm`, `CategoryManager`

### Visual Assets (`public/images/`)
- `hero-studymate.jpg` — AI-generated hero workspace illustration (landing page).
- `empty-tasks.jpg` — AI-generated empty-state illustration (when no tasks exist).
- `study-workflow.svg` — Custom vector workflow diagram (How It Works section).
- `auth-banner.svg` — Custom indigo glassmorphic banner (Login & Register pages).

---

## 7. Installation & Local Setup

### Prerequisites
- Node.js 18+ (tested with Node `v26.15.1`)
- A free [Supabase](https://supabase.com/) project

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase project credentials from **Project Settings → API**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
   > **Security Note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code or `NEXT_PUBLIC_*` variables.

3. **Run the database migration**
   Open your Supabase Dashboard → **SQL Editor**, paste the contents of [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql), and execute it.

   *(Optional)* For easy university assignment testing, you can disable "Confirm email" under **Authentication → Providers → Email** in Supabase so newly registered students are signed in immediately.

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

### Available Scripts
```bash
npm run dev        # Start local development server
npm run build      # Create production build
npm run start      # Start production server
npm run lint       # Run ESLint checks
npm run typecheck  # Run TypeScript type checking
```

---

## 8. Database Schema

Defined in [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql).

### `public.profiles`
| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `UUID` | Primary Key, references `auth.users(id)` ON DELETE CASCADE |
| `full_name` | `TEXT` | NOT NULL, length >= 2 |
| `created_at` | `TIMESTAMPTZ` | NOT NULL DEFAULT `now()` |

### `public.categories`
| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `UUID` | Primary Key, DEFAULT `gen_random_uuid()` |
| `user_id` | `UUID` | NOT NULL, FK → `public.profiles(id)` ON DELETE CASCADE |
| `name` | `TEXT` | NOT NULL, unique per user (case-insensitive) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL DEFAULT `now()` |

### `public.tasks`
| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `UUID` | Primary Key, DEFAULT `gen_random_uuid()` |
| `user_id` | `UUID` | NOT NULL, FK → `public.profiles(id)` ON DELETE CASCADE |
| `category_id` | `UUID` | Nullable, FK → `public.categories(id)` ON DELETE SET NULL |
| `title` | `VARCHAR(160)` | NOT NULL, length >= 2 |
| `description` | `TEXT` | NOT NULL DEFAULT `''` |
| `deadline` | `TIMESTAMPTZ` | NOT NULL |
| `priority` | `VARCHAR(10)` | NOT NULL CHECK (`'High'`, `'Medium'`, `'Low'`) |
| `status` | `VARCHAR(15)` | NOT NULL CHECK (`'Pending'`, `'In Progress'`, `'Completed'`) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL DEFAULT `now()` |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL DEFAULT `now()` (auto-updated by trigger) |

### Security & Triggers
- **Row Level Security (RLS)** enabled on `profiles`, `categories`, and `tasks` so authenticated users can only view, insert, update, and delete rows belonging to `auth.uid()`.
- **Trigger `on_auth_user_created`** automatically inserts a `profiles` row and seeds 5 starter categories (`Assignments`, `Exams`, `Projects`, `Labs`, `Reading`) for each new student.
- **Trigger `trg_tasks_validate_category_owner`** guarantees a task cannot reference another user's category.
- **Trigger `trg_tasks_set_updated_at`** updates `tasks.updated_at` on every modification.

---

## 9. Database ER Diagram

```mermaid
erDiagram
    PROFILES {
        uuid id PK "References auth.users.id"
        text full_name
        timestamptz created_at
    }

    CATEGORIES {
        uuid id PK
        uuid user_id FK "References profiles.id"
        text name
        timestamptz created_at
    }

    TASKS {
        uuid id PK
        uuid user_id FK "References profiles.id"
        uuid category_id FK "Nullable, references categories.id"
        varchar title
        text description
        timestamptz deadline
        varchar priority "High | Medium | Low"
        varchar status "Pending | In Progress | Completed"
        timestamptz created_at
        timestamptz updated_at
    }

    PROFILES ||--o{ CATEGORIES : "owns"
    PROFILES ||--o{ TASKS : "creates"
    CATEGORIES ||--o{ TASKS : "organizes"
```

---

## 10. Project Folder Structure

```text
├── public/
│   └── images/
│       ├── auth-banner.svg
│       ├── empty-tasks.jpg
│       ├── hero-studymate.jpg
│       └── study-workflow.svg
├── src/
│   ├── app/
│   │   ├── (protected)/
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── profile/page.tsx
│   │   │   ├── tasks/
│   │   │   │   ├── add/page.tsx
│   │   │   │   ├── edit/[id]/page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── loading.tsx
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── layout/
│   │   ├── profile/
│   │   ├── tasks/
│   │   └── ui/
│   ├── lib/
│   │   ├── actions/
│   │   │   ├── auth.ts
│   │   │   ├── profile.ts
│   │   │   └── tasks.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── env.ts
│   │   │   ├── middleware.ts
│   │   │   └── server.ts
│   │   ├── validations/
│   │   │   ├── auth.ts
│   │   │   └── task.ts
│   │   └── utils.ts
│   ├── types/
│   │   └── database.ts
│   └── middleware.ts
├── supabase/
│   └── migrations/
│       └── 0001_init.sql
├── .env.example
└── README.md
```

---

## 11. Testing Checklist

Once `.env.local` is configured and `0001_init.sql` is applied in Supabase, verify each scenario:

- [ ] **1. Register a new user** at `/register` and confirm a profile + 5 default categories are created in Supabase.
- [ ] **2. Log in with valid credentials** at `/login` and confirm redirect to `/dashboard`.
- [ ] **3. Reject invalid credentials** with a clear error message and no session created.
- [ ] **4. Create a new task** at `/tasks/add` and verify it persists in `public.tasks` after page refresh.
- [ ] **5. Display saved tasks** on `/dashboard` (stats, upcoming deadlines, recent tasks) and `/tasks`.
- [ ] **6. Update an existing task** at `/tasks/edit/[id]` and verify `updated_at` and values update in PostgreSQL.
- [ ] **7. Delete a task** via the confirmation dialog and verify it is removed from PostgreSQL.
- [ ] **8. Filter tasks by priority** (`High`, `Medium`, `Low`), status, and category on `/tasks`.
- [ ] **9. Search tasks** by title keyword on `/tasks`.
- [ ] **10. Mark a task as completed** via the quick check button and verify dashboard completion rate updates.
- [ ] **11. Verify RLS isolation** by creating a second user and confirming User B cannot view, edit, or delete User A's tasks (even by direct `/tasks/edit/<user-a-task-id>` URL).
- [ ] **12. Verify protected routes** by logging out and visiting `/dashboard`, `/tasks`, `/tasks/add`, and `/profile` — all redirect to `/login`.

---

## 12. Screenshots

Add your screenshots after running locally with Supabase connected:

- Landing Page (`docs/screenshots/landing.png`)
- Login & Register (`docs/screenshots/auth.png`)
- Dashboard (`docs/screenshots/dashboard.png`)
- All Tasks & Filters (`docs/screenshots/tasks.png`)
- Add / Edit Task (`docs/screenshots/task-form.png`)
- Profile & Categories (`docs/screenshots/profile.png`)
