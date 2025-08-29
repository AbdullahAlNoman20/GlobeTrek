# 🌍 GlobeTrek – Virtual Exploration and Real-Time Travel Platform

*"Navigating New Horizons with Virtual and Personalized Real-Time Travel Guidance"*

---

## 📌 Overview
GlobeTrek is a **Virtual Exploration and Real-Time Travel Platform** designed to provide travelers with interactive, personalized, and real-time travel guidance. Unlike traditional travel platforms, GlobeTrek integrates **virtual tours, real-time updates, and community-driven content** to ensure users have an immersive travel experience.  

### Problem Statement
Existing travel platforms like TripAdvisor and Lonely Planet offer reviews and static content, but they **lack real-time interactivity** and **virtual exploration features**.  

### Solution Statement
GlobeTrek solves this by providing:  
- **Virtual Local Guides**  
- **Real-time travel updates**  
- **Premium memberships** for exclusive access  
- **Interactive booking & exploration experience**  

### Core Features
- User registration and authentication  
- Package booking system  
- Real-time travel updates  
- Virtual tour integration  
- Admin-controlled package management  
- Premium membership features  

---

## 👨‍💻 Our Team
- Abdullah Al Noman (221-15-5387)  
- Abrar Hameem Bornil (221-15-5331)  
- Nushrat Jahan Mila (221-15-5758)  
- Khatamoon Nur Maharu (221-15-5421)  
- Mostafizur Rahman (221-15-5316)  

---

## 🛠️ Tech Stack

**Frontend**: React.js, Tailwind CSS, Firebase Authentication  
**Backend**: Node.js, Express.js  
**Database**: MySQL  
**Tools/Hosting**: XAMPP, Firebase, Surge  

Badges:  
![React](https://img.shields.io/badge/Frontend-React-blue)  
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)  
![MySQL](https://img.shields.io/badge/Database-MySQL-orange)  
![License](https://img.shields.io/badge/License-MIT-yellow)  

---

## 📂 Project Folder Structure

```bash
GlobeTrek/
├── frontend/            # React client-side code
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── pages/       # Page views
│   │   ├── assets/      # Images, styles
│   │   └── App.js
│   └── package.json
│
├── backend/             # Node.js + Express server
│   ├── models/          # Database models
│   ├── routes/          # API endpoints
│   ├── config/          # DB connection config
│   └── server.js
│
├── database/            # SQL scripts & ER diagrams
│   └── project01.sql
│
├── docs/                # Documentation, diagrams, screenshots
│   └── screenshots/
└── README.md
```

---

## 🗄️ Database Design

### ERD & Schema  
The project uses **MySQL** with two main tables:  

1. **Users Table**  
   - `UserID` (Primary Key)  
   - `Name`  
   - `Email`  
   - `Password`  

2. **Packages Table**  
   - `PackageID` (Primary Key)  
   - `Title`  
   - `Description`  
   - `Price`  

---

## 🔄 System Workflow / Process

### Client Site
1. User fills out form.  
2. Request is sent to the server.  
3. Server processes request and connects to database.  
4. Response returned and displayed to user.  

### Server Site
1. Establishes connection with MySQL.  
2. Receives client request.  
3. Queries database.  
4. Sends results back to client.  

### Workflow Diagram
```mermaid
flowchart TD
    User[User] -->|Form Submit| Client[Client Site]
    Client -->|API Request| Server[Server Site]
    Server -->|SQL Query| DB[(MySQL Database)]
    DB -->|Data Response| Server
    Server -->|Response| Client
    Client -->|Display| User
```

---

## 🖼️ Screenshots

- Homepage  
![Homepage Screenshot](docs/screenshots/homepage.png)  

- Package Booking  
![Booking Screenshot](docs/screenshots/booking.png)  

- Login / Register  
![Auth Screenshot](docs/screenshots/auth.png)  

- Admin Panel  
![Admin Screenshot](docs/screenshots/admin.png)  

---

## 🏆 Competition

### Competitors
- **TripAdvisor**  
- **Lonely Planet**  

### GlobeTrek Advantages
- Real-time updates  
- Virtual tours  
- Community-driven content  
- Personalized travel experiences  

---

## 📊 Market Size & Valuation

- Initial Investment: **$5 million** (development, marketing, operations).  
- Global travel market expected to reach **$800 billion by 2025**.  
- Premium segment (15%): **$120 billion**.  
- If GlobeTrek captures **0.01% of market**: Revenue = **$12 million in Year 1**.  

---

## 🚀 Future Goals

1. AI Integration  
2. Celebrity & Dignitary Travel Announcements  
3. Premium Membership Plans  
4. Virtual Local Guides  

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js  
- MySQL  
- npm / yarn  

### Steps

```bash
# Clone repo
git clone https://github.com/username/GlobeTrek.git
cd GlobeTrek

# Frontend setup
cd frontend
npm install
npm run dev

# Backend setup
cd ../backend
npm install
node server.js

# Database setup
Import project01.sql into MySQL
```

---

## 📜 License
This project is licensed under the **MIT License**.  

---

## 🙌 Acknowledgement
Special thanks to our team members, supervisors, and course instructors for their guidance and support.  

---
