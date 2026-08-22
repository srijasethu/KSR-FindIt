# 🏫 KSR-FindIt — Campus Lost & Found Intelligent Platform

KSR-FindIt is a privacy-first campus Lost & Found platform designed for KSR Educational Institutions. It helps students and faculty report lost items, register found items securely, identify potential matches, verify ownership, and complete safe handovers through campus security.
 **KSR Educational Institutions**. 

Built with **Public Lost Listings + Strictly Private Confidential Found Records + 5-Factor Intelligent Matching Engine + Location Proximity + Human Ownership Verification + Dual Handover Confirmation**.

---

## 🚀 Quick Start (Zero External Database Setup Required)

The pplication uses an abstracted **JSON Repository Layer** that works out-of-the-box without requiring MySQL, PostgreSQL, MongoDB, or Supabase.

### 1. Start the Backend API

```bash
cd backend
npm install
npm run seed     # Seeds the demo user, lost items, private found records & demo matches
npm start        # Starts the Express REST API on http://localhost:5000
```


### 2. Start the Frontend Client

```bash
cd frontend
npm install
npm run dev      # Starts Vite dev server on http://localhost:5173
```

---

## 🔑 Demo Accounts

You can test every role and workflow immediately using the pre-seeded accounts or the built-in **Quick Role Switcher** at the top of the app:

| User | Email | Password | Role / Responsibility |
| :--- | :--- | :--- | :--- |
| **Vignesh** | `vignesh.student@ksr.edu` | `password123` | **Lost Item Reporter** (Apple AirPods Pro) |
| **Srija Sethu** | `srijasethu@ksr.edu` | `password123` | **Finder** (Found AirPods in Canteen) |
| **Arun Kumar** | `arun.student@ksr.edu` | `password123` | **Secondary Claimant** (Casio Calculator) |
| **Admin Desk** | `admin.security@ksr.edu` | `admin123` | **Campus Security Authority** (Disputes & Vault) |

---

## 🏗️ Architecture & Clean Repository Pattern

The backend is strictly decoupled from the underlying storage mechanism using the **Repository Pattern**:

```text
Frontend (React + Vite)
      ↓
REST API (Express Router)
      ↓
Controllers (Auth, Lost, Found, Match, Conversation, Handover)
      ↓
Services (Matching, Location, Notification, Image Feature)
      ↓
Repository Layer (UserRepository, LostReportRepository, etc.)
      ↓
Persistence Engine (JsonPersistence / Future MySQLPersistence)
```

Controllers and business logic **never execute storage/FS commands directly**. All operations pass through repository interfaces..!

---

## 🔄 Connecting a Real Production Database (MySQL / PostgreSQL) Later

When you are ready to connect a real production database (e.g. MySQL or PostgreSQL), **you do NOT need to change controllers, routes, or frontend API contracts!**

### Migration Steps:

1. Create a new repository implementation under `backend/src/repositories/mysql/`:
   - `MySqlLostReportRepository.js` implementing methods: `findActive()`, `findById()`, `create()`, `update()`, `softDelete()`.
2. In `backend/src/repositories/index.js`, simply swap the exported singleton:
   ```javascript
   // Change:
   // export const lostReportRepository = new JsonLostReportRepository();
   // To:
   export const lostReportRepository = new MySqlLostReportRepository(dbPool);
   ```
3. The rest of the entire application (Controllers, Services, Matching Algorithms, Frontend) will continue running seamlessly without touching a single line of code.


---

## 🛡️ Core Privacy Architecture

1. **Public Lost Reports**: Visible in the active campus browse noticeboard.
2. **Confidential Found Reports**: **100% PRIVATE**. 
   - Never exposed through a public browse feed.
   - Secret identifying marks & private images are shielded from prospective dishonest claimants.
   - Images served only through protected, authenticated endpoints (`/api/found-reports/:id/image`).
3. **Minimal Owner Alerts**: When a candidate match is detected, the owner is alerted with location proximity and time window without exposing secret marks.
4. **Human Ownership Verification**: The finder interviews the claimant in private chat to verify hidden details before agreeing to handover.
5. **Dual Safe Handover**: Both finder and owner confirm handover at designated campus security desks (e.g. Main Gate Security) before marking reports as `RESOLVED`.
6. **Self-Recovery Flow**: If an owner finds their own item, they can click **"I Found My Item"** to directly mark it `RESOLVED` without creating duplicate found reports.
7. **Soft-Delete Architecture**: Deleted records transition to `status = 'DELETED'` to stop matching while preserving historical audit logs.

---

## 📡 REST API Reference

### 🔐 Authentication
- `POST /api/auth/register` — Create a new student or faculty account (bcrypt hashed)
- `POST /api/auth/login` — Sign in and receive JWT token
- `GET /api/auth/me` — Get authenticated user profile
- `POST /api/auth/switch-persona` — Quick role switcher for demo evaluation

### 🔴 Public Lost Reports
- `GET /api/lost-reports` — Browse active lost reports (supports `search`, `category`, `location`, `page`, `limit`)
- `GET /api/lost-reports/:id` — View lost report details
- `GET /api/lost-reports/my` — View authenticated user's lost reports
- `POST /api/lost-reports` — Create public lost report (Multipart with image upload to `uploads/lost/`)
- `PUT /api/lost-reports/:id` — Update lost report & trigger re-matching
- `POST /api/lost-reports/:id/mark-found` — Mark own item as found by self (`RESOLVED`)
- `DELETE /api/lost-reports/:id` — Soft delete lost report (`DELETED`)

### 🔒 Confidential Found Reports
- `POST /api/found-reports` — Register confidential found item (Multipart upload to `uploads/found/`)
- `GET /api/found-reports/my` — Finder views their own reported found items
- `GET /api/found-reports/:id` — Finder/Admin view of found item
- `PUT /api/found-reports/:id` — Update found report & re-match
- `DELETE /api/found-reports/:id` — Soft delete found report
- `GET /api/found-reports/:id/image` — Protected found image endpoint (Authorized access only)

### ✨ Matching Engine & Verification Chat
- `GET /api/matches/my` — Get 5-factor weighted similarity matches (`image 35%`, `location 25%`, `category 20%`, `time 15%`, `description 5%`)
- `POST /api/matches/:id/select` — Finder selects match, triggers minimal notification to owner, creates chat
- `GET /api/conversations` — Get authenticated user's conversations
- `GET /api/conversations/:id` — Get conversation details
- `POST /api/conversations/:id/messages` — Send verification message
- `POST /api/conversations/:id/verification` — Finder updates verification rating (`VERIFIED`, `DISPUTED`)
- `POST /api/conversations/:id/handover` — Schedule campus handover point
- `POST /api/conversations/:id/handover/confirm` — Finder/Owner confirm physical return

### 🔔 Notifications & Admin
- `GET /api/notifications` — Get user notifications
- `PATCH /api/notifications/:id/read` — Mark notification read
- `POST /api/notifications/read-all` — Mark all notifications read
- `GET /api/admin/disputes` — Review disputed claims
- `POST /api/admin/disputes/:id/resolve` — Admin dispute resolution
- `GET /api/admin/found-vault` — Security audit vault of all found items
- `GET /api/admin/metrics` — Platform recovery and listing analytics

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
JWT_SECRET=ksr_findit_jwt_super_secret_key_2026
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```
