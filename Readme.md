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

## API Testing

The backend APIs were tested independently using Postman.

| Test | Expected Result | Verified Result |
|---|---|---|
| Create application with valid data | 201 Created | Passed |
| Get all applications | 200 OK | Passed |
| Get application by ID | 200 OK | Passed |
| Update application | 200 OK | Passed |
| Delete application | 200 OK | Passed |
| Invalid application ID | 400 Bad Request | Passed |
| Invalid MongoDB operator payload | 400 Bad Request | Passed |

The frontend was also tested for adding, editing, deleting, searching and filtering job applications.

## Screenshots

### Dashboard
![JobTrack Dashboard](docs/screenshots/dashboard.png)

### Add Application
![Add Application](docs/screenshots/add-application.png)

### Edit Application
![Edit Application](docs/screenshots/edit-application.png)

### Delete Confirmation
![Delete Confirmation](docs/screenshots/delete-confirmation.png)

## Code0 AI-Assisted Development

I used the Code0 VS Code extension during development to review and improve the backend implementation.

### Development Activities

**1. Centralized Error Handling**
- **Task:** Create centralized error-handling middleware.
- **Code0 assistance:** Helped implement consistent API error responses and improve server-side error handling.
- **Independent verification:** Tested API error responses and checked server console logs.
- **Outcome:** Added reusable error-handling middleware.

**2. MongoDB ObjectId Validation**
- **Task:** Validate application IDs before database operations.
- **Code0 assistance:** Helped create middleware to validate MongoDB ObjectIds.
- **Independent verification:** Tested an invalid ID using Postman and confirmed that the API returned `400 Bad Request`.
- **Outcome:** Invalid IDs are rejected before database queries.

**3. Request Body Validation and Security**
- **Task:** Improve request body validation and reject unsafe payloads.
- **Code0 assistance:** Helped implement field allowlisting and reject array payloads and MongoDB operator keys.
- **Independent verification:** Tested an invalid `$inc` payload and confirmed that the API returned `400 Bad Request`. Tested a valid application payload and received `201 Created`.
- **Outcome:** Improved API input validation and reduced the risk of unsafe database updates.

**4. Controller and API Improvements**
- **Task:** Review and improve the job application controller and API routes.
- **Code0 assistance:** Helped improve validation and error responses across CRUD operations.
- **Independent verification:** Tested Create, Read, Update and Delete operations using Postman.
- **Outcome:** Improved backend reliability and API response consistency.

### My Experience with Code0

Code0 helped me review implementation approaches and improve backend code. I independently reviewed the generated changes, ran the application, tested API endpoints using Postman and verified the results.

## Limitations

- The current application does not include user authentication.
- Application data is stored in the configured MongoDB database.
- The application is intended as a job application tracking tool.

## Author

Saloni Kumari

GitHub: https://github.com/Saloni0282