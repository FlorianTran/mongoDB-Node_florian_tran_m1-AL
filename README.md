# MongoDB Project

This project is a MongoDB-based application designed to manage and interact with a movie database. It includes a Node.js backend with middleware for authentication, routes for handling API requests, and a database for storing movie data.

## Author
- **Name**: Florian Tran  
- **Class**: M1 - AL  

---

## Features
- Authentication middleware for secure access.
- RESTful API routes for managing movies.
- MongoDB database integration.
- Docker support for easy deployment.

---

## Prerequisites
Before setting up the project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or later)
- [Docker](https://www.docker.com/) (optional, for containerized deployment)
- [MongoDB](https://www.mongodb.com/) (if not using Docker)

---

## Setup Instructions

1. **Clone the Repository**  
   Clone this repository to your local machine:
   ```bash
   git clone <repository-url>
   cd mongoDB
   ```

2. **Install Dependencies**  
   Install the required Node.js dependencies:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**  
   Create a `.env` file in the root directory and configure the necessary environment variables. Example:
   ```
   MONGO_URI=mongodb://localhost:27017/esgi
   MONGO_URI=mongodb://mongodb:mongodb@localhost:27017/esgi?authSource=admin // si vous utilisez docker
   PORT=3000
   JWT_SECRET=your_secret_key
   COOKIE_NAME=jwt
   ```

4. **Run the Application**  
   Start the application:
   ```bash
   npm start dev
   ```

5. **Access the Application**  
   The server will run on `http://localhost:3000` by default.

---

## Using Docker (Optional)

1. **Build and Start Containers**  
   Use the provided `docker-compose.yml` file to set up the application and MongoDB:
   ```bash
   docker-compose up --build
   ```

2. **Stop Containers**  
   To stop the containers, run:
   ```bash
   docker-compose down
   ```

---

## API Documentation

This project includes Swagger API documentation for all available endpoints.

1. **Access Swagger UI**  
   Once the application is running, navigate to `http://localhost:3000/api-docs` in your browser to view the Swagger UI.

2. **Explore Endpoints**  
   Use the Swagger UI to explore and test the available API endpoints interactively.

---

## File Structure
- `app.js`: Main application logic.
- `auth.middleware.js`: Middleware for authentication.
- `server.js`: Entry point for the server.
- `movies.json`: Sample movie data.
- `db/`: MongoDB database files.
- `models/`: Database models.
- `routes/`: API route handlers.

---

## License
This project is for educational purposes only.
