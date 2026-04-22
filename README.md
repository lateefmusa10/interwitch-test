# Merchant Activation Prototype

## Overview

This prototype demonstrates a lightweight solution to improve merchant activation by guiding users from onboarding completion to their first successful transaction.

## Features

* Setup readiness indicator
* Progress checklist
* Guided "first transaction" flow
* Basic validation and feedback

## Tech Stack

* React (Vite)
* Mock API (no backend required)

## How to Run

```bash
cd frontend
npm install
npm run dev
```

Then open:
http://localhost:5173

## Demo Flow

1. View merchant dashboard
2. Confirm readiness
3. Click "Make Your First Transaction"
4. Submit transaction
5. Return to dashboard (now activated)

## Trade-offs

* Uses mock API instead of real backend
* No authentication
* No real payment integration
* Minimal UI styling

## Next Steps

* Add backend (Django REST)
* Add notifications for inactive users
* Add admin analytics dashboard
