# CampusFix 🎓

### A Campus Issue Reporting and Management System

CampusFix is an open-source web application designed to simplify campus issue reporting and management. It aims to provide students with a centralized platform to report campus-related problems, track complaints, and communicate with campus administration.

> 🚧 **Project Status: Under Development**
>
> CampusFix is currently under active development. Some features are incomplete, and improvements are ongoing. Please use fictional data for testing.

🌐 [Live Deployment](https://campusfix-v7yl.onrender.com)

---

## 🎯 Project Objectives

- Simplify campus issue reporting.
- Improve communication between students and administration.
- Provide transparent complaint tracking.
- Reduce manual complaint management.
- Create a centralized campus maintenance platform.

---

## 🚀 Features

| Feature | Status |
|---------|--------|
| Student Login and Logout | 🟡 Implemented, testing pending |
| MongoDB Integration | 🟢 Implemented |
| Session Management | 🟢 Implemented |
| Student Profile | 🟡 Testing pending |
| Student Dashboard | 🟡 In Progress |
| Issue Submission | 🟡 In Progress |
| My Reports | 🟡 In Progress |
| Complaint Tracking | 🟡 In Progress |
| Admin Dashboard | 🔴 Planned |
| Password Hashing | 🔴 Planned |
| Image Upload | 🔴 Planned |
| Email Notifications | 🔴 Planned |
| Reports and Analytics | 🔴 Planned |

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page Structure |
| CSS3 | Styling and Layout |
| JavaScript | Application Logic |
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| MongoDB Atlas | Database |
| EJS | Server-Side Templating |
| Express Session | Session Management |
| Connect Mongo | Session Storage |
| Git & GitHub | Version Control |
| Render | Deployment |

---

## 📁 Project Structure

```text
CampusFix/
├── api/
├── public/
├── views/
├── app.js
├── server.js
├── test-db.js
├── package.json
├── package-lock.json
├── .gitignore
├── LICENSE
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 24.x
- npm
- MongoDB or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/divyansh-bhardwaj-01/CampusFix.git
```

### 2. Navigate to the Project Directory

```bash
cd CampusFix
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_random_session_secret
PORT=5300
NODE_ENV=development
```

Replace the placeholder values with your own configuration.

> Never upload your `.env` file or private credentials to GitHub.

### 5. Start the Server

```bash
npm start
```

For development mode:

```bash
npm run dev
```

### 6. Open in Browser

```text
http://localhost:5300
```

An existing student record in the test database is required to log in.

---

## 🗄️ Database Structure

CampusFix uses MongoDB for data storage.

**Database Name:** `college`

| Collection | Description |
|------------|-------------|
| students | Student account information |
| issues | Submitted campus complaints |
| sessions | User session information |

---

## 🔄 Proposed Application Workflow

```mermaid
flowchart TD
    A[Student Login] --> B[Student Dashboard]
    B --> C[Report an Issue]
    C --> D[Store Issue in MongoDB]
    D --> E[Pending]
    E --> F[Admin Review]
    F --> G[In Progress]
    G --> H[Resolved]
    H --> I[Student Feedback]
```

---

## 🚧 Current Limitations

- Dashboard integration is incomplete.
- Some reporting routes are under development.
- Complaint status management is pending.
- Password hashing is yet to be implemented.
- Administrative features are under development.
- End-to-end testing is pending.

The application is currently intended for development
and testing purposes only.

---

## 🗺️ Development Roadmap

### Phase 1 — Foundation

- [x] Project initialization
- [x] Frontend design
- [x] Express server setup
- [x] MongoDB integration
- [x] Session management setup
- [x] MIT License
- [x] Initial deployment

### Phase 2 — Core Functionality

- [ ] Complete student dashboard integration
- [ ] Complete issue submission workflow
- [ ] Implement student-specific reports
- [ ] Implement complaint tracking
- [ ] Add server-side input validation
- [ ] Implement password hashing

### Phase 3 — Administration

- [ ] Admin authentication
- [ ] Admin dashboard
- [ ] Complaint assignment
- [ ] Complaint status management
- [ ] User management

### Phase 4 — Advanced Features

- [ ] Image uploads
- [ ] Email notifications
- [ ] Search and filtering
- [ ] Analytics dashboard
- [ ] Student feedback system
- [ ] Automated testing
- [ ] Stable release

---

## 🌐 Deployment

CampusFix is deployed using Render for development
and testing purposes.

🔗 [Visit CampusFix](https://campusfix-v7yl.onrender.com)

---

## 🤝 Contributing

Contributions are welcome!

You can contribute by:

- Reporting bugs
- Improving documentation
- Fixing existing issues
- Suggesting new features
- Improving the user interface
- Writing automated tests

### Steps to Contribute

1. Fork the repository.
2. Clone your fork.
3. Create a new branch.

```bash
git checkout -b feature/new-feature
```

4. Make and test your changes.
5. Commit your changes.

```bash
git add .
git commit -m "Add new feature"
```

6. Push your changes.

```bash
git push origin feature/new-feature
```

7. Open a Pull Request.

---

## 🐛 Report an Issue

If you discover a bug or have a feature suggestion,
please open an issue with a clear description and
steps to reproduce it.

[Create an Issue](https://github.com/divyansh-bhardwaj-01/CampusFix/issues)

---

## 📄 License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for more information.

Copyright © 2026 Divyansh Bhardwaj

---

## 👨‍💻 Developer and Maintainer

**Divyansh Bhardwaj**

B.Tech Computer Science and Engineering  
Specialization in Cloud Computing

- [GitHub Profile](https://github.com/divyansh-bhardwaj-01)
- [Portfolio](https://divyanshbportfolio.netlify.app/)
- [LeetCode](https://leetcode.com/u/divyansh_bhardwaj_01/)

---

## ⭐ Support

If you find CampusFix useful, consider giving this
repository a star.

Your feedback and contributions are appreciated.

---

**CampusFix — A step towards smarter campus management.**
