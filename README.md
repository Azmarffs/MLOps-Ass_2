# MLOps Assignment #2: Full-Stack Microservices Application

## Architecture Overview

This project implements a full-stack microservices application with the following services:

- **Frontend Service**: React-based UI for user interactions
- **Backend Service**: Node.js/Express API for handling requests
- **Authentication Service**: JWT-based authentication management
- **Database Service**: PostgreSQL database for data persistence

## Technology Stack

- **Frontend**: React with TypeScript
- **Backend**: Node.js with Express
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: PostgreSQL
- **Containerization**: Docker
- **Orchestration**: Kubernetes (Minikube)

## Project Structure

```
├── frontend/          # React frontend application
├── backend/           # Node.js backend API
├── auth-service/      # Authentication microservice
├── database/          # Database initialization scripts
├── docker/            # Docker configurations
├── k8s/              # Kubernetes deployment files
├── docker-compose.yml # Local development setup
└── README.md         # This file
```

## Features

- User Registration (Signup)
- User Login
- Password Reset (Forgot Password)
- JWT-based Authentication
- Responsive UI Design
- Microservices Architecture
- Containerized Deployment
- Kubernetes Orchestration

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Minikube
- kubectl
- Node.js (for local development)

### Local Development

1. Clone the repository
2. Run `docker-compose up` to start all services locally
3. Access the application at `http://localhost:3000`

### Kubernetes Deployment

1. Start Minikube: `minikube start`
2. Apply Kubernetes configurations: `kubectl apply -f k8s/`
3. Access the application via Minikube IP

## Deployment Instructions

Detailed deployment instructions are provided in the `docs/` directory.
