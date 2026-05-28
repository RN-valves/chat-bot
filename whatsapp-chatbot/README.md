# WhatsApp FAQ Chatbot (MERN)

Complete WhatsApp FAQ chatbot backend and admin panel, ready for deployment on Render.

## Project Structure

```text
whatsapp-chatbot/
├── server/
│   ├── index.js
│   ├── routes/
│   │   ├── webhook.js
│   │   └── faq.js
│   ├── controllers/
│   │   ├── webhookController.js
│   │   └── faqController.js
│   ├── models/
│   │   └── FAQ.js
│   ├── services/
│   │   └── whatsappService.js
│   ├── seed.js
│   ├── .env.example
│   └── package.json
├── client/
│   ├── src/
│   ├── .env.example
│   └── package.json
├── render.yaml
└── README.md
```

## Features

- Express API with MongoDB (Mongoose)
- WhatsApp webhook verification and message handling
- Automatic keyword-based FAQ replies
- Default fallback message for unknown queries
- Full FAQ CRUD API
- React + Tailwind admin panel for managing FAQs
- Render deployment config for backend and frontend

## Environment Variables

Create `server/.env`:

```env
MONGODB_URI=
ACCESS_TOKEN=
PHONE_NUMBER_ID=
VERIFY_TOKEN=
PORT=5000
NODE_ENV=production
CLIENT_URL=
```

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

## Local Setup

### 1) Backend

```bash
cd server
npm install
npm run dev
```

### 2) Seed sample FAQs

```bash
cd server
npm run seed
```

### 3) Frontend

```bash
cd client
npm install
npm run dev
```

## API Endpoints

### Webhook

- `GET /webhook` - Verify webhook with Meta (returns `hub.challenge`)
- `POST /webhook` - Receive WhatsApp messages and reply

### FAQs

- `GET /api/faqs` - List all FAQs
- `GET /api/faqs/:id` - Get FAQ by id
- `POST /api/faqs` - Create FAQ
- `PUT /api/faqs/:id` - Update FAQ (including `isActive` toggle)
- `DELETE /api/faqs/:id` - Delete FAQ

## Webhook Behavior

When a WhatsApp message is received:

1. Incoming message and sender number are logged in server console.
2. Message text is matched against active FAQ keywords (case-insensitive).
3. If a match is found, matching FAQ answer is sent.
4. If no match is found, this default reply is sent:

```text
Thank you for contacting RN Valves & Faucets!
We couldn't find an answer.
Call us: +91-818-780-2314
```

## Render Deployment

`render.yaml` includes:

- Node web service for backend (`server/`)
- Static web service for React admin (`client/`)

### Deploy steps

1. Push this repository to GitHub.
2. In Render, create a new Blueprint deployment from the repo.
3. Set backend environment variables in Render:
   - `MONGODB_URI`
   - `ACCESS_TOKEN`
   - `PHONE_NUMBER_ID`
   - `VERIFY_TOKEN`
   - `CLIENT_URL` (frontend URL once deployed)
4. Deploy services.

## Notes

- All API responses are JSON.
- Backend uses ES Modules consistently.
- Error handling is included in all async controllers and services.
