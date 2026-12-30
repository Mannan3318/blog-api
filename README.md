# TechVerse Blog REST API

A RESTful API built using Node.js and Express to manage blog posts. Developed as part of my Week 4 Full Stack Development Internship at SDM Technology.

## Features

- Retrieve all blog posts
- Retrieve a specific post by ID
- Create new blog posts
- Update existing blog posts
- Delete blog posts
- Input validation and error handling
- HTTP status codes
- Modular project structure
- API testing using Postman

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Nodemon
- dotenv
- CORS
- Git and GitHub

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/posts | Retrieve all posts |
| GET | /api/posts/:id | Retrieve a specific post |
| POST | /api/posts | Create a new post |
| PUT | /api/posts/:id | Update an existing post |
| DELETE | /api/posts/:id | Delete a post |

## Project Structure

```text
blog-api/
├── controllers/
│   └── postController.js
├── routes/
│   └── postRoutes.js
├── data/
│   └── posts.js
├── server.js
├── .gitignore
├── package.json
├── package-lock.json
├── Blog REST API.postman_collection.json
└── README.md
```

## Installation and Setup

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies:

```bash
npm install
```

4. Create a .env file in the root directory:

```env
PORT=5000
```

5. Start the development server:

```bash
npm run dev
```

6. Access the API at:

```text
http://localhost:5000/api/posts
```

## Sample Request

POST /api/posts

```json
{
  "title": "Learning Node.js and Express",
  "content": "Building REST APIs using Express.",
  "author": "Mannan"
}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created successfully |
| 400 | Invalid request data |
| 404 | Resource or endpoint not found |

## Postman Testing

All five CRUD endpoints were tested using Postman.

The exported Postman collection is included in this repository.

To test the API:

1. Start the Express server.
2. Open Postman.
3. Import the provided Postman collection.
4. Execute the API requests.
5. Use the ID returned by the POST request for PUT and DELETE operations.

## Data Storage

This project uses in-memory mock data. Changes made through API requests are reset whenever the server restarts.

Database integration can be implemented in the future using MySQL or MongoDB.

## Learning Outcomes

- Node.js and Express fundamentals
- REST API architecture
- CRUD operations
- HTTP methods and status codes
- Express routing and middleware
- Controllers and modular code organization
- Request validation and error handling
- Environment variables
- API testing using Postman

## Future Improvements

- MySQL database integration
- User authentication and authorization
- Pagination and search functionality
- Automated API testing
- Integration with the TechVerse React frontend

## Author

Mannan Mehirchandani

Developed as part of the Full Stack Development Internship at SDM Technology.