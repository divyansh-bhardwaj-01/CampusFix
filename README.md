CampusFix 🎓
CampusFix is a web app for reporting campus maintenance problems. The goal is for a student to report a broken fan in a classroom, see the report in My Reports, and follow its progress until the maintenance team resolves it.
🚧 Under development
The student dashboard and report pages are still being connected. Use fictional data for testing. The full reporting workflow is not ready for real complaints.

Render deployment · Report a bug · MIT license
Project status
Area	What the current code supports	What still needs work
Student accounts	Login and logout handlers, MongoDB sessions, and a profile page	Add password hashing before using real accounts
Dashboard	A dashboard template and some complaint counts	Render the dashboard after login and supply all category counts
Report an issue	A form template and a submission handler that saves a report as Pending	Connect the form to GET /report and test submission from the browser
My Reports	A template for the report list and totals	Add GET /my-reports and load only the signed-in student's reports
Staff review	New reports start as Pending	Build a staff view for updating reports to In Progress or Resolved
Run locally
You need Node.js 24.x, npm, Git, and a separate MongoDB test database. You can use a local MongoDB server or MongoDB Atlas.
1. Clone and install
git clone https://github.com/divyansh-bhardwaj-01/CampusFix.git
cd CampusFix
npm ci
2. Configure the environment
Create a file named .env next to server.js. This example assumes MongoDB is running on your computer.
MONGODB_URI=mongodb://127.0.0.1:27017/college
SESSION_SECRET=replace_with_a_random_value
NODE_ENV=development
PORT=5300
For Atlas, replace MONGODB_URI with your test cluster's connection string. The app uses the college database. Keep .env private.

Generate a session secret in your terminal and paste the output into SESSION_SECRET.
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
3. Start the server
npm run dev
Open http://localhost:5300. You should see the student login form. Use npm start to run the server without automatic restarts.
4. Try a local test account
The login form expects an existing record in college.students. In MongoDB Compass, connect to your test database, open or create the students collection in college, and insert this fictional document. Let MongoDB generate the _id.
{
  "fullName": "Demo Student",
  "email": "student@example.com",
  "password": "local-demo-only",
  "course": "B.Tech",
  "year": "2"
}
Use the email and password above only on your local test instance. The current login handler compares the submitted password directly with the stored value. Never reuse a real password.

Known issue after login: A successful login redirects to /dashboard. That route currently tries to render my-reports without defining the report list and totals, so the next page can return a server error. The dashboard template is views/index.ejs.
How the project fits together
File or folder	Purpose
[server.js](server.js)	Starts the Node.js server
[app.js](app.js)	Defines Express routes, MongoDB queries, and session handling
[](views/)	EJS templates for the dashboard, profile, and report pages
[](public/)	Login and confirmation pages, styles, and browser assets
[package.json](package.json)	Dependencies, Node.js version, and start commands
The college database uses students for accounts, issues for complaints, and sessions for login sessions.
Next milestone
A student should be able to complete this entire test in a browser.
- [ ] Sign in and see the dashboard with the correct category counts.
- [ ] Report a broken fan in Room 204 and receive a confirmation.
- [ ] Open My Reports and see the new complaint marked Pending.
- [ ] Sign out, then sign in with a second test account and confirm that the first student's complaint stays private.
Contributing
Open an issue with the steps to reproduce the problem, what you expected, and what happened. Remove personal information from screenshots.

For a code change, fork the repository, create a branch, and open a pull request describing the change and how you tested it.
Maintainer and license
Maintained by Divyansh Bhardwaj. Released under the MIT License.
