# 🎬 Movie Central - Rating & Review System

Welcome to **Movie Central**, a premium, full-featured movie discovery platform designed for cinephiles. This project provides a sleek, "Blackish Red" themed interface for users to browse movies, write reviews, and for admins to manage the entire content library with ease.

![Project Preview Placeholder](https://via.placeholder.com/1200x600/1a0000/ffffff?text=Movie+Central+Premium+UI)

---

## 🛠️ Tech Stack & Architecture

This project is built using a modern, high-performance tech stack designed for scalability and a smooth user experience.

### **1. React.js (with Vite)**
- **Purpose**: Core Frontend Framework.
- **Why?**: React allows for a component-based architecture, making the UI highly reusable and efficient. We use **Vite** as the build tool for lightning-fast development and optimized production builds.

### **2. Bootstrap 5**
- **Purpose**: Responsive Styling & Layout.
- **Why?**: Bootstrap provides a solid grid system and pre-built components (like Modals and Buttons) that we've customized with our **Blackish Red** CSS variables to create a premium, dark-mode cinematic feel.

### **3. React Router DOM (v6)**
- **Purpose**: Dynamic Client-Side Routing.
- **Why?**: It enables seamless navigation between the Home, Movie Details, Profile, and Admin pages without refreshing the browser, providing a "Single Page Application" (SPA) feel.

### **4. Lucide React**
- **Purpose**: Modern Iconography.
- **Why?**: Lightweight and consistent icons that enhance the visual clarity of the UI (e.g., search icons, star ratings, and user profiles).

### **5. Context API**
- **Purpose**: State Management (Authentication).
- **Why?**: Used to manage the global authentication state, allowing us to identify if a user is a regular visitor or the Admin (`samri`) and protect specific routes accordingly.

---

## ✨ Features

### **For Users**
- **Discovery**: Search and filter movies by genre (Action, Sci-Fi, etc.).
- **Details**: View posters, descriptions, and watch official YouTube trailers.
- **Ratings**: Give 1-5 star ratings and leave detailed reviews.
- **Profile**: Manage your bio and track your recent activity timeline.

### **For Admins**
- **Dashboard**: Real-time analytics on users, movies, and reviews.
- **Modal CRUD**: Add, Edit, or Delete movies and users through sleek Bootstrap Modals.
- **Role Control**: Promote users to Admin or manage account statuses.

---

## 🚀 How to Run (Step-by-Step)

Follow these steps to get your own instance of Movie Central running locally.

### **Step 1: Clone the Repository**
Open your terminal and run:
```bash
git clone https://github.com/Sam2830nat/Movie-Rating-and-Review-System.git
cd "movie rating and review site"
```
*(Insert Gif: Terminal cloning repo)*

### **Step 2: Install Dependencies**
Ensure you have [Node.js](https://nodejs.org/) installed, then run:
```bash
npm install
```
This will download all necessary packages like React, Bootstrap, and Lucide.
*(Insert Gif: Terminal running npm install)*

### **Step 3: Launch Development Server**
Start the project in development mode:
```bash
npm run dev
```
*(Insert Gif: Terminal running npm run dev)*

### **Step 4: Access the App**
Open your browser and navigate to:
`http://localhost:5173`

---

## 🔑 Admin Credentials

To access the Admin Dashboard and all moderation features:
- **Username**: `samri`
- **Password**: `samriunlimited`

---

## 🎨 Design Colors
| Element | Color Code |
| :--- | :--- |
| **Main Background** | `#0a0000` (Deep Black) |
| **Primary Theme** | `#1a0000` (Blackish Red) |
| **Accent Red** | `#e50914` (Vibrant Red) |
| **Text** | `#ffffff` (Pure White) |

---

Developed with ❤️ for the movie community.
