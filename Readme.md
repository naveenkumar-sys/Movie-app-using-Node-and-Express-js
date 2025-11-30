# Movie App

A Node.js REST API application for managing movies with full CRUD (Create, Read, Update, Delete) operations. Built with Express.js and MongoDB.

## Features

- ✅ Create new movies
- ✅ Retrieve all movies
- ✅ Get movies by ID
- ✅ Update movie information
- ✅ Delete movies
- ✅ MongoDB integration with Mongoose ODM
- ✅ CORS support for cross-origin requests
- ✅ Environment-based configuration

## Project Structure

```
Movie app/
├── Controllers/
│   └── movieControllers.js      # Movie CRUD operations logic
├── Database/
│   └── db.config.js             # MongoDB connection configuration
├── Model/
│   └── movieSchema.js           # Movie schema definition
├── Routers/
│   └── movieRouters.js          # API route definitions
├── package.json                 # Project dependencies
├── server.js                    # Express server setup
└── Readme.md                    # Project documentation
```

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Middleware:** CORS, body-parser
- **Environment:** dotenv

## Installation

### Prerequisites

- Node.js and npm installed
- MongoDB running locally or remote URI available

### Steps

1. **Clone or download the project**

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create a `.env` file in the root directory:**

   ```
   MONGODB_URL=mongodb://localhost:27017/movieapp
   PORT=5000
   ```

   Replace `mongodb://localhost:27017/movieapp` with your MongoDB connection string.

4. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

## API Endpoints

### 1. Welcome Route

```
GET /
```

Returns a welcome message.

### 2. Create a Movie

```
POST /api/movies/create
```

**Request Body:**

```json
{
  "Name": "Movie Title",
  "Director": "Director Name",
  "Rating": 8.5
}
```

**Response:**

```json
{
  "message": "The Movie is created successfully",
  "data": {
    "_id": "...",
    "Name": "Movie Title",
    "Director": "Director Name",
    "Rating": 8.5
  }
}
```

### 3. Get All Movies

```
GET /api/movies/getAll
```

**Response:**

```json
{
  "message": "The data fetched successfully",
  "data": [
    {
      "_id": "...",
      "Name": "Movie Title",
      "Director": "Director Name",
      "Rating": 8.5
    }
  ]
}
```

### 4. Get Movie by ID

```
GET /api/movies/getById/:id
```

**Response:**

```json
{
  "message": "The specific data is fetched successfully",
  "data": {
    "_id": "...",
    "Name": "Movie Title",
    "Director": "Director Name",
    "Rating": 8.5
  }
}
```

### 5. Update a Movie

```
PUT /api/movies/update/:id
```

**Request Body:**

```json
{
  "Name": "Updated Title",
  "Director": "Updated Director",
  "Rating": 9.0
}
```

**Response:**

```json
{
  "message": "the Data is Updated successfully",
  "data": {
    "_id": "...",
    "Name": "Updated Title",
    "Director": "Updated Director",
    "Rating": 9.0
  }
}
```

### 6. Delete a Movie

```
DELETE /api/movies/delete/:id
```

**Response:**

```json
{
  "message": "The movie is deleted successfully",
  "data": []
}
```

## Movie Schema

The Movie model has the following fields:

| Field    | Type   | Required | Description              |
| -------- | ------ | -------- | ------------------------ |
| Name     | String | Yes      | Title of the movie       |
| Director | String | Yes      | Name of the director     |
| Rating   | Number | Yes      | Movie rating (e.g., 8.5) |

## Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with auto-reload (using nodemon)

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **nodemon** - Development tool for auto-reloading

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Successful operation
- `403` - Invalid ID provided
- `404` - Resource not found
- `503` - Server error

## Future Enhancements

- Add input validation and sanitization
- Implement authentication and authorization
- Add pagination for movie listing
- Add search and filter functionality
- Add unit and integration tests
- Add API documentation with Swagger
- Implement caching mechanisms
- Add more movie fields (genre, release date, etc.)

## License

ISC

## Author

Created as a learning project for Node.js and Express.js

---

**Note:** Make sure to configure your `.env` file with the correct MongoDB connection string before running the application.

**Documentation Link:** https://documenter.getpostman.com/view/50350220/2sB3dLUXGn.
