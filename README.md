# Product Management API

Project ini dibuat sebagai bahan portfolio untuk melamar internship .NET Developer. Aplikasi ini menampilkan implementasi sistem manajemen produk sederhana dengan backend ASP.NET Core Web API dan frontend React, sehingga bisa menunjukkan kemampuan membangun full-stack CRUD application.

## Tujuan Project

- Menyediakan REST API untuk mengelola data produk
- Menampilkan dashboard admin produk yang terhubung langsung ke backend
- Menunjukkan alur create, read, update, dan delete dalam satu project
- Menjadi project portfolio yang relevan untuk posisi .NET Developer Intern

## Fitur Utama

- Menampilkan daftar produk dari database
- Menambahkan produk baru
- Mengubah data produk
- Menghapus produk
- Menampilkan ringkasan data seperti total produk, total nilai produk, rata-rata harga, dan harga tertinggi
- Mencari produk berdasarkan nama atau id

## Teknologi yang Digunakan

### Backend

- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- Swagger / OpenAPI
- C#

### Frontend

- React JS
- Vite
- JavaScript
- CSS

## Struktur Project

```bash
ProductManagementAPI/
├── Controllers/
├── Data/
├── DTOs/
├── Models/
├── Services/
├── frontend/
├── Program.cs
├── ProductManagementAPI.csproj
└── products.db
```

## Cara Menjalankan Project

### Menjalankan Backend

```bash
cd /Users/apple/ProductManagementAPI
dotnet run
```

Backend akan berjalan di:

```bash
http://localhost:5186
```

Swagger dapat diakses di:

```bash
http://localhost:5186/swagger
```

### Menjalankan Frontend

```bash
cd /Users/apple/ProductManagementAPI/frontend
npm install
npm run dev
```

Frontend akan berjalan di:

```bash
http://localhost:5173
```

## Pengembangan Project

Project ini dibuat untuk memperlihatkan pemahaman dasar dan praktik implementasi:

- RESTful API pada ASP.NET Core
- Arsitektur sederhana menggunakan Controller, Service, DTO, dan DbContext
- Integrasi frontend React dengan backend .NET
- Pengelolaan state, form, dan konsumsi API pada sisi frontend

## Catatan

Project ini masih dapat dikembangkan lebih lanjut, misalnya dengan:

- Validasi form yang lebih lengkap
- Authentication dan Authorization
- Pagination dan sorting data
- Deploy backend dan frontend ke hosting publik
- Desain dashboard yang lebih kompleks
