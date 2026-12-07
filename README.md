# Nivaran – Support Ticket Management System

![Nivaran Home Page](screenshots/home.png)

Nivaran is a full-stack Support Ticket Management System that allows users to report issues, track their tickets, and manage support requests. Admins can monitor submitted tickets and update their status to ensure efficient issue resolution.

---

## Live Demo

**Live Application:** https://nivaran-amber.vercel.app/

**GitHub Repository:** https://github.com/iamraj333/Nivaran

---

## Features

### User
- User Registration and Login
- Create Support Tickets
- View All Personal Tickets
- Update Existing Tickets
- Delete Tickets
- Track Ticket Status

### Admin
- Admin Authentication
- View All User Tickets
- Monitor Support Requests
- Update Ticket Status
- Mark Tickets as In Progress or Resolved

---

## Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- JavaScript
- React Icons

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

**Development Tools**
* Visual Studio Code
* Git
* GitHub
* MongoDB Atlas / MongoDB
* Postman

---

## Screenshots

### Register Page
![Home Page](screenshots/register.png)
### User Login Page
![Home Page](screenshots/UserLogin.png)
### Admin Login Page
![Home Page](screenshots/adminLogin.png)
### User Dashboard Page
![Home Page](screenshots/userDashboard.png)
### Admin Dashboard Page
![Home Page](screenshots/adminDashboard.png)
### Admin Ticket Management Page
![Home Page](screenshots/ManageTicket.png)
### Create Ticket Page
![Home Page](screenshots/CreateTicket.png)

---

## Project Structure

```text
Nivaran/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   ├── Models/
│   ├── Router&Controller/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/iamraj333/Nivaran.git
cd Nivaran
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
CLIENT_URL=client_url
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ENV_NODE=development or production according level

<!-- Access admin dashboard -->
ADMIN_EMAIL=admin@nivaran.com
ADMIN_PASSWORD=admin777@nivaran
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_SERVER_URL=your_backend_url
```

Start the frontend:

```bash
npm run dev
```

---

## Admin Credentials

The following test accounts can be used to access different user roles in Nivaran.

| User Role    | Email                   | Password                   |
| ------------ | ----------------------- | -------------------------- |
| User         | jay@gmail.com           | 123456                     |
| Admin        | admin@nivaran.com       | admin777@nivaran           |

---

## Ticket Status

Tickets can have the following statuses:

- Open (by default)
- In Progress
- Resolved

Users can track their submitted tickets, while admins are responsible for updating ticket statuses.

---

## Security Features

The application includes the following security-related implementations:

* Password hashing using bcryptjs.
* JWT-based authentication.
* HTTP-only authentication cookies.
* Protected routes and role-based access control.
* Separate user and admin access.
* Backend validation for important operations.
* Environment variables for sensitive configuration.

---

## Future Enhancements

- Email notifications for ticket creation and status updates.
- Ticket priority levels (Low, Medium, High).
- Ticket discussion and reply system between users and admins.
- File and image attachments for support tickets.
- Dashboard analytics and ticket statistics.
- Password reset functionality.

---

## AI Assistance Disclosure

AI tools, including ChatGPT and Google Gemini, were used during the development of this project to assist with debugging, troubleshooting, understanding technical concepts, and improving code where needed.

The project implementation, feature development, integration, and testing were carried out with personal involvement. AI tools were used as supporting resources throughout the development process.

---

## Author

#### **Rajkumar Gupta**
(Full Stack Developer)

<br/>Github Link: https://github.com/iamraj333
<br/>LinkedIn Link: https://www.linkedin.com/in/guptarajkumar
<br/>Portfolio Link: https://www.rajcraft.online

Developed as a full-stack web development project using the MERN stack.