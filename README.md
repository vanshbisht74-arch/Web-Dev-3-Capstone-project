Name - Vansh Viraj Bisht
Roll no. 2501010183
Btech Cse Core 
Section A

# Forgotten Places

> **Some places disappear. Their stories shouldn't.**

A full-stack Web Development III capstone for discovering, documenting, reviewing and preserving forgotten, abandoned, historic and culturally significant places.


## A. Problem Statement

Local histories are often scattered across memories, old photographs, social posts and word-of-mouth. Once a building, cinema, station, workshop or landmark disappears, its context can disappear with it. Forgotten Places provides one searchable archive where contributors can document places, curators can verify submissions, and explorers can discover and add community memories.

**Target users:** explorers/researchers, local-history enthusiasts, contributors, community curators and administrators.

**Real-world use:** a contributor submits a place record; a curator reviews it; once approved, the record becomes part of the public archive where visitors can search, save and discuss it.

## B. Solution & Technology Stack

### Solution

The application combines a public discovery experience with a moderated contribution workflow. Places contain structured metadata such as category, city, address, years, images, description and history. JWT authentication and role-based authorization control contribution, review and administration.

### Features
- Registration and login
- JWT authentication and bcrypt password hashing
- Explorer, Contributor, Curator and Admin roles
- Places CRUD
- Search and category filtering
- Place detail records
- Saved/bookmarked places
- Community comments
- Contributor submission workflow
- Curator approval/rejection
- Admin user-role management and archive statistics
- MongoDB persistence
- Validation, protected routes and centralized API error handling
- Responsive editorial/museum-style interface
- Seeded demonstration records and accounts

### Technology
| Technology | Use |
|---|---|
| React + Vite | Frontend UI and development server |
| React Router | Client-side navigation |
| Axios | Frontend REST API communication |
| Node.js | Backend runtime |
| Express.js | REST API and middleware |
| MongoDB | Persistent document database |
| Mongoose | Schemas, validation and database access |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| Lucide React | Interface icons |
| CSS | Responsive premium UI |

## C. How to Run the Application

### Prerequisites
- Node.js 18+
- npm
- MongoDB Community Server running locally or a MongoDB connection URI
- Git

### Clone
```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
cd forgotten-places
```

### Backend
```bash
cd backend
npm install
```
Create `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/forgotten_places
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Seed the database:
```bash
npm run seed
```
Start the backend:
```bash
npm run dev
```
API: `http://localhost:5000`
Health check: `http://localhost:5000/api/health`

### Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start:
```bash
npm run dev
```
Open: `http://localhost:5173`

### Demo accounts
All demo accounts use password `demo1234`:
| Role | Email |
|---|---|
| Explorer | explorer@forgottenplaces.demo |
| Contributor | contributor@forgottenplaces.demo |
| Curator | curator@forgottenplaces.demo |
| Admin | admin@forgottenplaces.demo |

Do not use these credentials in production.

## D. Actors / User Roles

### Explorer
Can register/login, browse approved records, search/filter, open place details, save places and add comments.

### Contributor
Has Explorer capabilities plus submitting new place records, editing own pending records, deleting own records and tracking review status.

### Curator
Can access pending submissions and publish/reject records with a review decision. Curator actions are protected at the API level.

### Admin
Can manage users and roles, manage places/comments through protected APIs, and view archive statistics.

### Workflow
`Contributor submits → Pending → Curator reviews → Published/Rejected → Explorer discovers → Save/Comment`

## E. Actor-Wise API Documentation

Base URL: `http://localhost:5000/api`

### Actor: Public / Explorer

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/places` | Browse/search/filter places | No |
| GET | `/places/:id` | View a place | No for published records |
| GET | `/places/:placeId/comments` | Read comments | No |
| POST | `/auth/register` | Register Explorer/Contributor | No |
| POST | `/auth/login` | Login | No |
| GET | `/auth/me` | Current user | Bearer JWT |
| GET | `/users/profile` | Current profile | Bearer JWT |
| POST | `/users/saved/:placeId` | Save/remove a place | Bearer JWT |
| GET | `/users/saved` | View saved places | Bearer JWT |
| POST | `/places/:placeId/comments` | Add comment | Bearer JWT |

Example request:
```http
GET /api/places?search=cinema&category=cinema
```
Example response:
```json
{
  "places": [{ "title": "The Regal Cinema", "city": "Delhi", "status": "published" }],
  "total": 1,
  "page": 1,
  "pages": 1
}
```

### Actor: Contributor

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| POST | `/places` | Submit a place | Contributor/Curator/Admin JWT |
| PUT | `/places/:id` | Edit own pending submission | Contributor JWT |
| DELETE | `/places/:id` | Delete own submission | Contributor JWT |
| GET | `/places` | View/search records | Bearer/No auth depending status |

Example:
```http
POST /api/places
Authorization: Bearer <JWT>
Content-Type: application/json
```
```json
{
  "title": "Old Regent Cinema",
  "category": "cinema",
  "city": "Delhi",
  "address": "Old Market Road",
  "description": "A former single-screen cinema.",
  "history": "Opened in 1987 and closed in 2015.",
  "yearEstablished": 1987,
  "yearClosed": 2015
}
```
Response: the created record with `status: "pending"`.

### Actor: Curator

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/places?status=pending` | Review queue | Curator/Admin JWT |
| GET | `/places/stats` | Archive statistics | Curator/Admin JWT |
| POST | `/places/:id/review` | Approve/reject | Curator/Admin JWT |
| PUT | `/places/:id` | Correct/manage place | Curator/Admin JWT |
| DELETE | `/places/:id` | Remove place | Curator/Admin JWT |

Example:
```http
POST /api/places/PLACE_ID/review
Authorization: Bearer <CURATOR_JWT>
Content-Type: application/json
```
```json
{ "status": "published", "curatorNote": "Verified against the submitted historical record." }
```
Response:
```json
{ "status": "published", "curatorNote": "Verified against the submitted historical record." }
```

### Actor: Admin

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/users` | List users | Admin JWT |
| PATCH | `/users/:id/role` | Change user role | Admin JWT |
| GET | `/places/stats` | Platform statistics | Admin JWT |
| DELETE | `/places/:id` | Remove place | Admin JWT |
| DELETE | `/places/comments/:id` | Moderate comment | Admin/Curator JWT |

Example:
```http
PATCH /api/users/USER_ID/role
Authorization: Bearer <ADMIN_JWT>
Content-Type: application/json
```
```json
{ "role": "curator" }
```

Response:
```json
{
  "id": "...",
  "name": "Mira Curator",
  "email": "mira@example.com",
  "role": "curator"
}
```

## Folder Structure
```text
forgotten-places/
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── seed.js
│       └── server.js
└── frontend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── services/
        ├── App.jsx
        ├── main.jsx
        └── styles.css
```

## Development Workflow Demonstrated
Requirement → UI design → React components → REST API → Express controllers/routes → Mongoose models → MongoDB → authentication/authorization → validation/error handling → seeded testing → documentation.

## Notes
Images are stored as remote image URLs to keep the local project simple; no third-party storage credentials are required. For production, image uploads can be connected to object storage.
