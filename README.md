# 🐾 FaunaFlux – Wildlife Conservation Platform

> A digital wildlife conservation platform designed to connect citizens and forest authorities, enabling wildlife monitoring, reporting, community participation, and data-driven conservation.

## 🌐 Live Website

🔗 **Live Demo:** https://flauna-flux.vercel.app/

## 📌 Overview

FaunaFlux is a wildlife conservation platform that aims to create a centralized digital ecosystem for communication between citizens and forest authorities.

The platform provides different functionalities based on user roles, allowing citizens to report wildlife-related incidents and access conservation information, while authorities can monitor wildlife data, manage reports, and access research resources.

The project was developed with a focus on **responsive frontend development, REST API integration, role-based functionality, and data management**.

---

## ✨ Key Features

### 👤 Citizen Features

- User registration and login
- Wildlife population tracking
- Report wildlife-related incidents
- View climate and environmental information
- Participate in the conservation community
- Access wildlife-related information

### 🏛️ Authority Features

- Dedicated authority login
- Authority dashboard
- Monitor wildlife population data
- Manage and review citizen reports
- Upload and download research reports
- Access protected conservation information

### 🔐 Authentication & Security

- Role-based user and authority access
- Secure authentication flow
- Protected application routes
- Backend API integration

---

## 🛠️ Technology Stack

### Frontend

- **React.js**
- JavaScript
- HTML5
- CSS3
- React Components
- REST API Integration

### Backend

- **Node.js**
- **Express.js**
- REST APIs

### Database

- **MongoDB**

### AI / API

- **Hugging Face API**

### Development Tools

- Git
- GitHub
- VS Code

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │       User          │
                    │ Citizen / Authority │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │     (JavaScript)     │
                    └──────────┬──────────┘
                               │
                         REST API Calls
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Node.js / Express │
                    │      Backend        │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │      MongoDB        │
                    │      Database       │
                    └─────────────────────┘
