
# Database Setup - To-Do List REST API

## 1. Database Overview

This project uses MongoDB Atlas as its cloud database. Mongoose is used to connect the Node.js application with MongoDB and manage task data.

## 2. Database Information

- Database Name: todoDB
- Collection Name: tasks
- Database Provider: MongoDB Atlas
- ODM: Mongoose

## 3. Task Collection Structure

The tasks collection stores the following information:

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated unique ID |
| title | String | Required task title, maximum 100 characters |
| description | String | Optional task description |
| isCompleted | Boolean | Task completion status, default false |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Task creation date |
| updatedAt | Date | Last modification date |

## 4. MongoDB Atlas Setup

1. Create an account on MongoDB Atlas.
2. Create a free database cluster.
3. Create a database user with a username and password.
4. Add your current IP address under Network Access.
5. Select Connect and choose Drivers.
6. Select Node.js and copy the MongoDB connection string.
7. Add the connection string to the project's .env file.

## 5. Environment Configuration

Create a `.env` file in the project root directory.

Add the following variables:

    PORT=5000
    MONGO_URI=your_mongodb_connection_string

Replace the placeholder with your actual MongoDB Atlas connection string.

The `.env` file contains private information and should not be uploaded to GitHub.

## 6. Required Packages

Install the following packages:

    npm install express mongoose dotenv

Install Nodemon for development:

    npm install --save-dev nodemon

## 7. Running the Application

Start the development server using:

    npm run dev

When the database connection is successful, the terminal displays:

    MongoDB connected successfully
    Server running on port 5000

## 8. Database Persistence

Task information is stored in MongoDB Atlas. The data remains available even after the application server is stopped and restarted.

The application uses Mongoose models to create, retrieve, update, and delete task records.
