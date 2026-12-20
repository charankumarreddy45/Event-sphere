# EventSphere — Event Management Platform

EventSphere is a full-stack event discovery, publishing and booking application built with Node.js, Express, MongoDB and a responsive HTML/CSS/JavaScript frontend.

## Features
- Register and sign in with JWT authentication; attendee and organizer account types
- Explore and search events by title, venue and category
- Organizers can create, edit and delete their own events
- Attendees can book tickets, cancel bookings and view booking history
- Booking capacity checks and booking totals
- Demo payment status flow (does not process real payments)
- Dashboard with hosted-event, ticket and booking-value summaries
- Contact form stores messages in MongoDB
- Responsive navy, purple and coral interface
- Postman collection included

## Requirements
- Node.js 18 or newer
- npm
- MongoDB local installation or MongoDB Atlas account

## Setup (Windows PowerShell)
1. Extract the ZIP and open the `EventSphere_Project` folder in VS Code.
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create `.env` from the example:
   ```powershell
   Copy-Item .env.example .env
   ```
4. Edit `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
5. Start development server:
   ```powershell
   npm run dev
   ```
6. Open http://localhost:5001

## API endpoints
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — sign in
- `GET /api/events` — list/search events (`?search=` and `?category=`)
- `GET /api/events/mine` — organizer's events (auth)
- `POST /api/events` — create event (auth)
- `PUT /api/events/:id` — update own event (auth)
- `DELETE /api/events/:id` — delete own event (auth)
- `GET /api/bookings/mine` — attendee bookings (auth)
- `GET /api/bookings/organizer` — bookings for organizer events (auth)
- `POST /api/bookings` — book tickets (auth)
- `PATCH /api/bookings/:id/cancel` — cancel booking (auth)
- `PATCH /api/bookings/:id/payment` — mark demo payment as paid (auth)
- `POST /api/contact` — save contact message

## Postman
Import `postman/EventSphere.postman_collection.json`. For protected routes, set the `token` collection variable to the JWT returned by login/register.

## Notes
- Payment is intentionally a demo status update. No real payment gateway or money transfer is connected.
- Contact messages are saved to MongoDB; email notifications are not configured.
- For production, add rate limiting, stronger validation, email verification, secure deployment secrets and a real payment provider.
