# SquadHelp

SquadHelp is a naming-contest marketplace. Customers launch paid contests for a company name, tagline, or logo. Creators browse active contests and submit offers. A moderator reviews offers before customers see them. Users chat in real time, rate completed work, and cash out.

This repository started as a training clone of the SquadHelp product. The commercial work on top of that starter is the main engineering story: role-based workflows, a chat rewrite from MongoDB to PostgreSQL, JWT refresh tokens, logging, and product pages delivered against a specification.
<img width="1920" height="1080" alt="04338cd3-ff05-4adf-b0f5-62cb29d9ec75" src="https://github.com/user-attachments/assets/b60e6a5b-ba7b-4efc-b074-8837b943d747" />
<img width="1920" height="1080" alt="83af2686-39a5-4e4b-8e4a-29e51c54708e" src="https://github.com/user-attachments/assets/4af6bd57-c1f3-48b3-a69d-d13841274c59" />
## Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router 6, Redux Toolkit, Formik, Yup, Sass, Socket.IO client |
| Backend | Node.js, Express, Sequelize, Socket.IO, Multer, JWT, bcrypt, Nodemailer, Winston |
| Databases | PostgreSQL 15 for users, contests, offers, payments, and chats; MongoDB kept for the NoSQL query task |
| Auth | Access JWT + refresh JWT in an httpOnly cookie |
| Infra | Docker Compose for client, API, Postgres, and Mongo |

## Features

- Three roles: `customer`, `creator`, `moderator`
- Multi-step contest creation with mock card payment
- Creator dashboard with contest filters
- Moderator queue for offer approval or rejection
- Real-time chat: dialogs, favorites, blacklist, catalogs
- Socket notifications for offers, ratings, and messages
- How It Works page, customer Events page, avatar and contest file uploads
- Winston error logs with daily backup

## What I did

I implemented the specification tasks on top of the existing marketplace.

The hardest piece was rewriting chat from MongoDB to PostgreSQL. The original chat stored conversations as documents with nested participant, blacklist, and favorite arrays. I designed a normalized SQL schema (`Conversations`, `ConversationsParticipants`, `Messages`, `Catalogs`, `CatalogsConversations`), wrote the ERD, replaced Mongoose controllers with Sequelize queries, and kept Socket.IO for live messages. Chat tables later moved into Sequelize migrations.

I also added the moderator role end to end:

- Postgres enum migration and seed user
- `moderatorStatus` on offers
- paginated `/offers` review UI
- customers only see offers with status `resolve`
- email notification on approve/reject

Other completed work:

- JWT refresh flow: access token + refresh cookie, `/refresh` rotation, Axios retry
- secrets moved from source files into environment variables
- How It Works marketing page and customer Events page
- SQL and Mongo query tasks
- server error logging with scheduled log rotation
- seed users and contest form dictionaries
- class components gradually moved to functional components

## Recruiter highlights

- Document-to-relational migration of a live feature, with schema design and query rewrite
- Role-based access control across API, UI, and registration rules
- Session hardening: short-lived access JWT, refresh cookie, client interceptor
- Full-stack delivery against a written TZ: layout, React pages, SQL/NoSQL, Node logging, fullstack features
- Real-time layer kept intact while the persistence model changed

## Demo accounts

Password for all seed users: `Q!werty123456`

| Role | Email |
|---|---|
| Customer | `customer@gmail.com` |
| Creator | `creator@gmail.com` |
| Moderator | `moderator@gmail.com` |

## Run locally

```bash
docker compose -f docker-compose-dev.yaml up --build
