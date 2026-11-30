# MyGarage

MyGarage is a vehicle modification tracking website built
using Node.js, Express.js, EJS, Bootstrap, and MongoDB.

The website allows users to view vehicles and their
modifications. An administrator can log in to manage
vehicle information.

## Features

- View vehicles in the garage
- Add new vehicles
- Edit existing vehicles
- Delete vehicles with confirmation
- Track vehicle modifications and costs
- Track build progress
- Administrator login and logout
- Protected administrator routes
- Input validation and CSRF protection
- Responsive black-and-red design

## Technologies Used

- Node.js
- Express.js
- Express Generator
- EJS
- Bootstrap
- CSS
- JavaScript
- MongoDB Atlas
- Mongoose
- express-session
- connect-mongo
- bcrypt

## Installation

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   npm install

4. Create a .env file with:

   MONGODB_URI=your_mongodb_connection_string
   SESSION_SECRET=your_session_secret
   ADMIN_PASSWORD_HASH=your_bcrypt_password_hash

5. Start the server:

   npm start

6. Open http://localhost:3000

## CRUD Operations

Create: Administrators can add vehicles.

Read: Visitors can view saved vehicles.

Update: Administrators can edit vehicle information.

Delete: Administrators can delete vehicles after confirmation.

## Security

The application uses administrator authentication,
password hashing, sessions, protected routes,
CSRF tokens, and server-side input validation.

Sensitive environment variables are stored in a
local .env file and are excluded from GitHub.

## Styling and References

Bootstrap 5.3.3 is used for responsive layout,
navigation, buttons, and forms.

Bootstrap website:
https://getbootstrap.com/

Custom styling is implemented in:
public/stylesheets/style.css

## Author

Naymath Syed

## Course

INFR3120 - Assignment 3