# School Equipment Lending Portal — Phase 1 (Manual Development)

This repository contains a complete **manual (Phase 1)** implementation for the FSAD 2025 Assignment.

## 🧱 Stack
- **Backend:** Node.js + Express + SQLite
- **Frontend:** React + Bootstrap
- **API Docs:** Swagger (openapi.yaml) + Postman collection (in /docs)
- **Auth:** Simulated token-based login

## 🧩 Features
✅ User Authentication (Student, Staff, Admin)  
✅ Equipment CRUD (Admin only)  
✅ Borrow/Return/Approve Requests  
✅ **Overlap prevention** for equipment bookings  
✅ Search, filter, and dashboard pages  
✅ Clean UI (Bootstrap) and modular React components  

## 🧑‍💻 Demo Users
| Role | Email | Password |
|------|--------|-----------|
| Student | alice@student.edu | password |
| Staff | bob@staff.edu | password |
| Admin | carol@admin.edu | password |

## 🚀 How to Run

### 1️⃣ Backend
```bash
cd backend
npm install
npm run init-db
npm start
```
Server runs on **http://localhost:4000**

### 2️⃣ Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on **http://localhost:3000**

> Ensure backend is running first, then open http://localhost:3000 in browser.

## 📘 Docs
See `/docs/openapi.yaml` for Swagger API spec and `EquipmentLending.postman_collection.json` for Postman collection.

## 🧾 Assignment Notes
- Implements **Phase 1 (Manual Development)** fully.  
- Ready for **Phase 2 (AI-Assisted)** refactoring using Copilot, Claude, or Cursor.  
- Overlap prevention ensures total borrowed quantity never exceeds available stock for overlapping dates.

---
© 2025 FSAD Assignment — Saumya Suman & Team
