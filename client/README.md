# JobTrack – Job Application Tracker

A full-stack MERN application to manage and track job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications with a custom confirmation modal.
- Search applications by company name or job title.
- Filter applications by status.
- Dashboard statistics for total applications, applied, interviews, selected and rejected.
- Store application data in MongoDB.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
JobTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account or MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/Saloni0282/JobTrack.git
cd JobTrack
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file using the required variables from `.env.example`. Add your own MongoDB connection string and server port.

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file and configure the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create an application |
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get an application by ID |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Screenshots

Screenshots of the dashboard, add/edit form and delete confirmation will be added here.

## Code0 AI-Assisted Development

This section will document 3–5 actual development activities completed using the Code0 VS Code extension, including the task, assistance received, independent verification and outcome.

## Limitations

- The current application does not include user authentication.
- Application data is stored in the configured MongoDB database.
- The application is intended as a job application tracking tool.

## Author

Saloni Kumari

GitHub: https://github.com/Saloni0282