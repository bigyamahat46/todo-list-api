
# Todo List REST API

## Project Description

The Todo List REST API is a backend application developed using Node.js, Express.js, and MongoDB. It allows users to create, read, update, and delete tasks through REST API endpoints.

## Features

- Create new tasks.
- View all tasks.
- View a single task by ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by completion status.
- Validate task data.
- Handle errors with appropriate HTTP status codes.
- Store task data in MongoDB Atlas.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- REST Client (VS Code)

## Project Structure

```text
todo-list-api/
│
├── middleware/
│   └── error.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env.example
├── .gitignore
├── DATABASE.md
├── db.js
├── package.json
├── request.http
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Yusufali63/todo-list-api.git
```

### 2. Open the project folder

```bash
cd todo-list-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the example connection string with your own MongoDB Atlas connection string.

### 5. Start the server

```bash
npm run dev
```

The server will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Filtering

Get completed tasks:

`GET /api/tasks?completed=true`

Get incomplete tasks:

`GET /api/tasks?completed=false`

## Testing

The API can be tested using the VS Code REST Client extension.

Open `request.http` and click **Send Request** above each request.

## Database

This project uses MongoDB Atlas for persistent data storage and Mongoose for database operations.

## Author

Bigya Mahat

BIT Student  
Model Institute of Technology