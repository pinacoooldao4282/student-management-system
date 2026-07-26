# Student Management System

A full-stack web application for managing student data.  
I built this project to improve my skills in Java, Spring Boot, React and working with relational databases.

The application provides a dashboard where students can be added, edited, searched and removed.

## Features

- Add new students
- Edit existing student information
- Delete students
- View student details
- Search and filter students
- Dashboard with basic statistics
- Form validation
- Error handling
- REST API for communication between frontend and backend
- Responsive user interface

## Technologies

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven

### Frontend

- React
- JavaScript
- Vite
- Tailwind CSS

### Database

- PostgreSQL

### Other

- Docker
- Docker Compose
- Git and GitHub

## Project Structure

```text
student-management-system/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com.campus.studentmanager/
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── dto/
│   │       │       ├── exception/
│   │       │       ├── model/
│   │       │       ├── repository/
│   │       │       └── service/
│   │       └── resources/
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   └── services/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Architecture

The backend uses a layered architecture:

```text
React Frontend
      |
      | REST API
      v
Controller
      |
      v
Service
      |
      v
Repository
      |
      v
PostgreSQL
```

Spring Data JPA and Hibernate are used for communication between the Java backend and PostgreSQL database.

## Running the Project

### Using Docker

If Docker is installed, the complete application can be started with:

```bash
docker compose up --build
```

### Running the Backend

Navigate to the backend directory:

```bash
cd backend
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

### Running the Frontend

Navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend will then be available locally through the Vite development server.

## What I Learned

During this project I gained practical experience with:

- Building REST APIs with Spring Boot
- Working with controllers, services and repositories
- Connecting Java applications to PostgreSQL
- Using Hibernate and Spring Data JPA
- Building a frontend with React
- Connecting a React frontend to a REST API
- Handling form validation and errors
- Using Git and GitHub for version control
- Using Docker to run multiple services

## Future Improvements

I plan to continue improving the project. Possible additions include:

- User authentication and login
- Admin and user roles
- Spring Security
- Automated backend and frontend tests
- More detailed dashboard statistics
- Deployment of the application
