# ✈️ Flight Tracking System

A modern **Flight Tracking System** built using the **MERN Stack** that enables users to search, track, and monitor flights in real time. The application features secure user authentication, live flight information through external APIs, and a responsive user interface for an enhanced user experience.

---

## 🚀 Features

- 🔐 User Registration & Login (JWT Authentication)
- ✈️ Search flights by source and destination
- 📍 Track flights using flight number
- 🌍 Nearby flights based on user location
- 🔄 Real-time flight information via external Flight API
- 🗄️ SQLite database for authentication
- 🎨 Responsive UI built with React and Tailwind CSS
- ⚡ RESTful API using Express.js

---

✈ Flight Tracking System
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔐 JWT Authentication
🌍 Live Flight Tracking
📍 Nearby Flights
⚡ React + Express
🗄 SQLite Database
☁ External Flight APIs
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## 🏗 System Architecture

```mermaid
flowchart LR

    U[User]
    B[Browser]
    R[React + Tailwind]
    E[Express API]
    A[Authentication]
    F[Flight Service]
    API[Flight API]
    DB[(SQLite Database)]

    U --> B
    B --> R
    R --> E

    E --> A
    E --> F

    A --> DB
    F --> API
```

## 🔐 Authentication Flow

```mermaid
sequenceDiagram

participant User
participant React
participant Express
participant SQLite

User->>React: Enter Login Credentials
React->>Express: POST /login
Express->>SQLite: Verify User
SQLite-->>Express: User Found
Express-->>React: JWT Token
React-->>User: Dashboard
```

## ✈ Flight Tracking Flow

```mermaid
flowchart TD

A[User Search Flight]
B[React Frontend]
C[Express Backend]
D[Flight API]
E[Flight Information]

A --> B
B --> C
C --> D
D --> C
C --> B
B --> E
```

## 👨‍💼 Admin Flow

```mermaid
flowchart TD

A[Admin Login]
B[JWT Authentication]
C[Dashboard]
D[Manage Users]
E[Monitor API]
F[Logout]

A --> B
B --> C
C --> D
C --> E
D --> F
E --> F
```

## 🚀 Deployment Architecture

```mermaid
flowchart LR

Client[React App]

Server[Node + Express]

DB[(SQLite)]

API[Flight API]

Client --> Server
Server --> DB
Server --> API
```

## 📂 Folder Structure

```
Flight-Tracking-System
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── hooks
│   │   └── App.jsx
│   │
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── routes
│   ├── database
│   ├── models
│   ├── utils
│   ├── .env
│   └── server.js
│
└── README.md
```

## 🔄 Application Workflow

```mermaid
flowchart TD

Start([Start])

Start --> Login

Login --> Register

Register --> Database

Database --> Login

Login --> Dashboard

Dashboard --> SearchFlight

Dashboard --> NearbyFlights

Dashboard --> TrackFlight

SearchFlight --> FlightAPI

NearbyFlights --> FlightAPI

TrackFlight --> FlightAPI

FlightAPI --> Results

Results --> Logout

Logout --> End([End])
```


## 📡 API Architecture

```mermaid
graph TD

Client

Client --> Auth

Client --> Flights

Auth --> Register

Auth --> Login

Auth --> Logout

Flights --> Search

Flights --> Nearby

Flights --> Track

Search --> FlightAPI

Nearby --> FlightAPI

Track --> FlightAPI
```





## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- JWT Authentication
- SQLite
- bcrypt
- dotenv

### APIs
- OpenSky Network API
- AviationStack API (Optional)

---

## 📂 Project Structure

```
Flight-Tracking-System/
│
├── client/                 # React Frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                 # Express Backend
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── database/
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/Flight-Tracking-System.git
cd Flight-Tracking-System
```

---

### 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Configure the following variables inside `.env`:

```env
JWT_SECRET=your_secret_key

FLIGHT_API_PROVIDER=OPENSKY
# or
FLIGHT_API_PROVIDER=AVIATIONSTACK

FLIGHT_API_KEY=your_api_key
```

Seed the database:

```bash
npm run seed
```

Start the server:

```bash
npm start
```

---

### 3️⃣ Frontend Setup

```bash
cd ../client
npm install
npm run dev
```

Open your browser:

```
http://localhost:5173
```

---

## 🔑 Demo Credentials

```
Email:
seed@local.test

Password:
Seed@1234
```

---

## 🌐 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |

### Flight Services

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/flights/nearby?lat=&lon=` | Nearby Flights |
| GET | `/api/flights/search?source=&dest=` | Search Flights |
| GET | `/api/flights/track/:flightNumber` | Track Flight |

---

## 🔌 Flight API Providers

The application supports multiple flight data providers.

### OpenSky Network
- Free and open-source flight data
- Default provider

### AviationStack
- Rich flight information
- Requires an API Key
- Free tier available


## 🔮 Future Enhancements

- 🗺️ Live Flight Map
- 📱 Mobile Responsive Improvements
- ⭐ Favorite Flights
- 🔔 Flight Delay Notifications
- 📅 Flight History
- 🌙 Dark Mode
- 📊 Flight Analytics Dashboard

---




## 👨‍💻 Author

**Abhijeet Prajapati**

GitHub: https://github.com/Sidhackz3

LinkedIn: https://www.linkedin.com/in/abhijeet-prajapati-413738230/

---

## 📄 License

This project is developed for educational and learning purposes.



