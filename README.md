# Full-Stack Blogging Application

> **⚠️ View only — not open source.**
> This code is public for viewing only. Copying, modifying, deploying, redistributing or reusing any part of it (code, design, texts or branding), or using it to train AI models, is not allowed without written permission. See [LICENSE](LICENSE).

A modern blogging platform where users can register, authenticate, and manage their own posts. Built with a Node.js/Express/MongoDB backend and a Vue.js/Vite frontend.

---

## Overview

This application enables users to:

- Register and log in  
- Create, read, update, and delete their own blog posts (CRUD)  
- Navigate seamlessly through the app with a single-page experience  

---

## Core Features

- **Post Management**  
  - Create, edit, and delete blog posts  
- **User Dashboard**  
  - View a list of your own posts, with quick links to edit or delete  
- **Routing & Navigation**  
  - Client-side routing powered by Vue Router  

---

## Tech Stack

- **Backend**  
  - Node.js  
  - Express  
  - MongoDB  
  - Mongoose ODM  
  - ioReddis
- **Frontend**  
  - Vue.js 3  
  - Vite  
  - Vue Router  
  - TailwindCSS
- **API Testing**  
  - Thunder Client  
- **Version Control**  
  - Git & GitHub  

---

## Backend Architecture
- **Server**  
 - controllers     # Request handlers for auth & posts
 - models          # Mongoose schemas (User, Post)
 - routes          # Express routers (auth.js, posts.js)
 - services        # Bis and DB logic
 - middleware      # authenticateUser (JWT), limiter (rate limtier) 
 - validators      # Data validation
 - config          # DB,ioRedis
 - app.js          # Entry point (Express setup)

 ---

## Frontend Architecture

## License

Copyright © 2025-2026 Miloš Milinkov. All rights reserved.

This project is proprietary and **not** open source. No licence is granted to use, copy, modify, deploy or distribute it. See [LICENSE](LICENSE) for the full terms. For permission requests, contact milos300399@gmail.com.

Security issues: see [SECURITY.md](SECURITY.md).
