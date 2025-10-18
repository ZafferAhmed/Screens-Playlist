# Screens & Playlists Backend

A RESTful API using **Express**, **MongoDB**, and **JWT** for managing screens and playlists, with authentication and robust validation.

---

## Table of Contents

- [Setup](#setup)
- [Data Model Diagram](#data-model-diagram)
- [API Endpoints & Error Shapes](#api-endpoints--error-shapes)
  - [Auth](#auth)
  - [Screens](#screens)
  - [Playlists](#playlists)
- [Validation & Security](#validation--security)
- [Indexes](#indexes)
- [Decisions Log](#decisions-log)
- [Seeding](#seeding)
- [Test Plan](#test-plan)
- [Swagger Docs](#swagger-docs)

---

## Setup

1. **Install dependencies:**
   ```
   npm install
   ```
2. **Configure environment:**
   Copy `.env.example` to `.env` and set the values:
   ```
   MONGO_URI=mongodb://localhost:27017/screens_playlists
   JWT_SECRET=your_jwt_secret
   ```
3. **Seed the database (optional):**
   ```
   npm run seed
   ```
4. **Start the server:**
   ```
   npm start
   ```
   Runs on `http://localhost:5001`.

---

## Data Model Diagram

classDiagram
class User {
email: String (unique)
password: String (hashed)
role: Enum("ADMIN","EDITOR")
}
class Screen {
name: String
isActive: Boolean
}
class Playlist {
name: String
itemUrls: [String] (max 10, valid URLs)
}

User <|-- "1" seed user

---

## API Endpoints & Error Shapes

### Auth

| Endpoint    | Method | Body                | Response  | Error                      |
| ----------- | ------ | ------------------- | --------- | -------------------------- |
| /auth/login | POST   | { email, password } | { token } | { message: "...error..." } |

---

### Screens

| Endpoint     | Method | Body / Params                         | Response                  | Error       |
| ------------ | ------ | ------------------------------------- | ------------------------- | ----------- |
| /screens     | GET    | ?search=&page=&limit=                 | [Screen]                  | -           |
| /screens     | POST   | { name } **(role: EDITOR/ADMIN req)** | New Screen                | { message } |
| /screens/:id | PUT    | -                                     | Screen (isActive toggled) | { message } |

---

### Playlists

| Endpoint       | Method | Body / Params                                            | Response                         | Error                         |
| -------------- | ------ | -------------------------------------------------------- | -------------------------------- | ----------------------------- |
| /playlists     | GET    | ?search=&page=&limit=                                    | [{\_id, name, itemCount, url[]}] | -                             |
| /playlists     | POST   | { name, itemUrls?: [string, ...] } **(≤ 10 valid URLs)** | Playlist                         | { message }                   |
| /playlists/:id | DELETE | -                                                        | { message: "deleted" }           | { message }, 404 if not found |

---

### Example Error Shape

{ "message": "Invalid credentials" }

All endpoints return errors with a `message` field.

---

## Validation & Security

- **Authentication:** All endpoints except `/auth/login` require a JWT in the `Authorization: Bearer <token>` header.
- **Roles:** Only `EDITOR`/`ADMIN` can create, update or delete entities.
- **Password Storage:** Passwords are hashed with bcryptjs.
- **Input Validation:**
  - `itemUrls`: Array of ≤ 10 valid URLs (Playlist).
  - `name`: Required, string (Playlist, Screen).
- **Security Headers:** CORS enabled.

---

## Indexes

- Text index on `name` fields in both Playlists and Screens for efficient search:
  ```
  screenSchema.index({ name: "text" });
  playlistSchema.index({ name: "text" });
  ```

---

## Decisions Log

- **No file upload:** Only URLs are stored for playlist items.
- **Only role-based restrict:** No granular ACL.
- **Virtuals/Count:** For playlist `itemCount`, uses a virtual getter.
- **Swagger used for documentation.**
- **Seed script resets all data each run.**

---

## Seeding

The seed script creates:

- 1 `ADMIN` user:
  ```
  email: admin@example.com
  password: Admin123!
  ```
- Default screens: Lobby, Conference Room
- Default playlist: Morning Mix (with example URL)

To seed, run:
npm run seed

---

## Test Plan

| Test Case                      | Covered? |
| ------------------------------ | -------- |
| Login with valid/invalid creds | Yes      |
| Create/read/update screens     | Yes      |
| Search screens/playlists       | Yes      |
| Create/delete playlist         | Yes      |
| Pagination                     | Yes      |
| Input validation               | Yes      |
| JWT rejection/role rejection   | Yes      |
| UI Automation                  | No       |

**Manual testing recommended via Swagger UI at `/api-docs` for all edge cases.**

---

## Swagger Docs

API documentation is available at:
http://localhost:5001/api-docs

Interactive UI for Try-It endpoints is provided for ease of exploration.

---

## .env.example

MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret

---

**For questions and issues, please create an Issue in the repo or contact the maintainer.**
