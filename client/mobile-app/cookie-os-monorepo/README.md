# COOKIE OS Monorepo (Starter)

## Structure
- apps/mobile-client : your Expo React Native app (move your existing code here)
- backend            : Node/Express "Brain"
- shared/types       : shared TypeScript contracts

## Backend quickstart
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

POST http://localhost:3333/api/interaction
body = InteractionRequest (see shared/types/cookie.ts)
