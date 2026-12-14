<div align="center">

# ⚡ DevPulse

**Lightweight Project, Kanban & Client-Status Management Built for Developers and Freelancers**

*مدیریت سبک و سریع پروژه‌های برنامه‌نویسی، برد کانبان و گزارش‌دهی شفاف به کارفرما*

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Dark_UI-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Live Demo](https://your-live-demo-link.vercel.app) • [Persian Documentation](#-مستندات-فارسی) • [API Architecture](#-api-endpoints-overview)

</div>

---

## 🇬🇧 English Documentation

### 📌 Overview & Problem Solved
Solo developers and freelancers often struggle between two extremes: bloated enterprise tools (like Jira) that slow down daily execution, or scattered notes and chat messages that leave clients wondering about project progress.

**DevPulse** solves this by providing a distraction-free, dark-mode workspace tailored for software workflows—combining a responsive Kanban/List task board, subtask checklists, time logging, automatic changelog generation, and a **one-click read-only client status page**.

> **🧪 Quick Demo Access:**
> * **Live URL:** `https://your-live-demo-link.vercel.app`
> * **Demo Email:** `demo@devpulse.app` | **Password:** `Demo@1234` *(or use the one-click Demo Login button)*

### ✨ Key Features
- **Dual-View Project Workspace:** Seamlessly toggle between an interactive **Kanban Board** (`Backlog`, `In Progress`, `Review`, `Done`) with drag-and-drop reordering and a structured **List View**.
- **Developer-Centric Task Management:** Auto-generated readable task keys (e.g., `DEV-101`), task categorization (`Feature`, `Bug`, `Refactor`, `Chore`), priority levels, nested subtasks, and time-tracking logs.
- **Instant Filtering & Search:** Real-time filtering by task type, priority, status column, and keyword search.
- **Public Client Status Portal (`/share/:shareToken`):** Share a secure, no-login read-only link with clients to showcase overall completion percentage, shipped tasks, and current work in progress.
- **Automated Changelog Builder:** Convert completed tasks in `Done` into clean, chronological release notes with one click.
- **Responsive Mobile-First Experience:** Adaptive layout with collapsible desktop sidebars and touch-friendly mobile drawers/tabs.

### 🛠 Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, React Router, dnd-kit (Drag & Drop), Lucide Icons
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT Authentication (HttpOnly Cookies)
- **Deployment:** Vercel (Frontend) & Render / Railway (Backend API)

### 🏗 Project Structure
```text
devpulse/
├── client/                  # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/      # Reusable UI, Kanban cards, Drawers, Modals
│   │   ├── pages/           # Auth, Projects, Board, ClientShare, Settings
│   │   ├── hooks/           # Custom hooks (optimistic updates, debounce, auth)
│   │   ├── services/        # Typed API client & interceptors
│   │   └── types/           # Shared TypeScript interfaces
└── server/                  # Node.js + Express + MongoDB Backend
    ├── models/              # User, Project, Task, ChangelogEntry schemas
    ├── routes/              # Modular REST endpoints
    ├── controllers/         # Business logic & validation
    └── middleware/          # Auth guard, error handler, rate limiting
```

### 🔌 API Endpoints Overview
| Module | Method | Endpoint | Purpose |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/login` & `/register` | User authentication & session issuance |
| **Projects** | `GET / POST` | `/api/projects` | List, filter, and create projects with `shareToken` |
| **Tasks** | `GET / POST` | `/api/projects/:id/tasks` | Fetch filtered tasks & create new tasks |
| **Board** | `PATCH` | `/api/projects/:id/tasks/reorder` | Persist Kanban column & order after Drag & Drop |
| **Details** | `POST / PATCH` | `/api/tasks/:id/subtasks` & `/time-logs` | Manage checklists and worked hours |
| **Public** | `GET` | `/api/public/projects/:shareToken` | Read-only client progress & changelog feed |

### 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/devpulse.git
   cd devpulse
   ```

2. **Setup Backend:**
   ```bash
   cd server
   npm install
   cp .env.example .env   # Configure MONGO_URI, JWT_SECRET, CLIENT_URL
   npm run dev
   ```

3. **Setup Frontend:**
   ```bash
   cd ../client
   npm install
   cp .env.example .env   # Configure VITE_API_BASE_URL
   npm run dev
   ```

### 📸 Screenshots
> *Add desktop Kanban board, task drawer, and mobile responsive screenshots here.*

---

## 🇮🇷 مستندات فارسی

### 📌 معرفی پروژه و مسئله‌ای که حل می‌کند
برنامه‌نویس‌های فریلنسر و تیم‌های کوچک معمولاً بین دو انتخاب گیر می‌کنند: ابزارهای بسیار سنگین و پیچیده (مثل Jira) که سرعت کار روزمره را می‌گیرند، یا پیام‌ها و یادداشت‌های پراکنده که باعث می‌شود کارفرما دید شفافی از پیشرفت پروژه نداشته باشد.

**DevPulse** یک فضای کاری مینیمال و Dark-Mode مخصوص برنامه‌نویس‌هاست که مدیریت تسک‌ها، باگ‌ها، ثبت زمان و تولید گزارش انتشار (`Changelog`) را یک‌جا جمع کرده و با یک **لینک عمومی بدون نیاز به ثبت‌نام**، وضعیت واقعی پیشرفت را به کارفرما نشان می‌دهد.

### ✨ قابلیت‌های کلیدی
* **نمای دوگانه برد کانبان و لیست:** جابه‌جایی سریع بین ستون‌های کانبان (`Backlog`، `In Progress`، `Review`، `Done`) با قابلیت Drag & Drop و نمای جدول خطی.
* **مدیریت تسک مخصوص دولوپرها:** شناسه خودکار برای هر تسک (مثل `DEV-101`)، دسته‌بندی نوع کار (`Feature`، `Bug`، `Refactor`، `Chore`)، سطح اولویت، چک‌لیست زیرتسک‌ها و ثبت ساعت کارکرد.
* **جستجو و فیلتر لحظه‌ای:** فیلتر کردن تسک‌ها بر اساس نوع، اولویت، ستون وضعیت و جستجوی سریع در عنوان و کد تسک.
* **صفحه وضعیت عمومی کارفرما (`/share/:shareToken`):** اشتراک‌گذاری یک لینک Read-Only امن با مشتری برای نمایش درصد پیشرفت کل پروژه، کارهای تحویل‌شده و موارد در حال انجام.
* **تولید خودکار Changelog:** تبدیل تسک‌های منتقل‌شده به ستون `Done` به تاریخچه انتشار و تغییرات قابل‌ارائه به کارفرما.
* **طراحی کاملاً واکنش‌گرا (Responsive):** بهینه‌سازی‌شده برای دسکتاپ، تبلت و موبایل با دسترسی لمسی راحت.

### 🛠 تکنولوژی‌های استفاده‌شده
* **فرانت‌اند:** React، TypeScript، Tailwind CSS، React Router، dnd-kit
* **بک‌اند:** Node.js، Express.js، MongoDB، Mongoose، احراز هویت با JWT
* **استقرار (Deploy):** Vercel برای فرانت‌اند و Render / Railway برای بک‌اند

### 🚀 راهنمای اجرای محلی (Local Setup)
1. کلون کردن مخزن:
   ```bash
   git clone https://github.com/your-username/devpulse.git
   ```
2. نصب وابستگی‌ها و تنظیم فایل `.env` در هر دو پوشه `server` و `client` مطابق فایل `.env.example`.
3. اجرای هم‌زمان بک‌اند و فرانت‌اند با دستور `npm run dev`.

---

<div align="center">

Built with focus on clean architecture, responsive UI, and real-world developer workflows.

</div>