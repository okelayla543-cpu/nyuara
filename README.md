# Nyuara – Kanal aspirasi warga

React + Vite (frontend), Express + Mongoose (backend), MongoDB (container yang sudah ada).

## A. Jalankan lokal (VS Code)
1. Pastikan MongoDB di Ubuntu Server membuka port 27017 ke jaringan Anda (`-p 27017:27017`).
2. `cd backend` → edit `.env`: ubah `MONGODB_URI` ke `mongodb://IP_UBUNTU_SERVER:27017/nyuara`, lalu ganti `JWT_SECRET`.
3. `npm install` → `npm run create-admin` → `npm run dev`
4. Terminal baru: `cd frontend` → `npm install` → `npm run dev`
5. Buka http://localhost:5173 (admin: http://localhost:5173/admin/login)

## B. Deploy dengan Docker Compose di Ubuntu Server
1. Salin proyek ke server (`git clone` atau scp).
2. `cp deployment/.env.example .env`, lalu isi `MONGODB_URI`, `MONGO_NETWORK`, `JWT_SECRET`.
3. `docker compose up -d --build`
4. Buat admin: `docker exec -it nyuara-backend node scripts/createAdmin.js admin PasswordKuat123`
5. Buka `http://IP_SERVER:8080`

## C. Lewat Portainer
Stacks → Add stack → Repository (isi URL GitHub, Compose path `compose.yaml`) atau Web editor (tempel isi compose.yaml).
Pada "Environment variables" isi: MONGODB_URI, MONGO_NETWORK, JWT_SECRET, WEB_PORT.
Klik Deploy the stack. Admin dibuat lewat Portainer > Containers > nyuara-backend > Console (`/bin/sh`) lalu jalankan perintah langkah B.4.
