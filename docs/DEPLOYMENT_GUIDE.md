# MLOps Assignment #2: Full-Stack Microservices Application

## Overview

This project implements a full-stack microservices application with user authentication features, containerized with Docker and orchestrated using Kubernetes on Minikube. The application demonstrates modern microservices architecture patterns with separate services for frontend, backend, authentication, and database.

## Architecture

### Microservices Components

1. **Frontend Service** (React + TypeScript)
   - Port: 3000 (Docker Compose) / 80 (Kubernetes)
   - Responsive UI for user interactions
   - Authentication forms (Login, Signup, Forgot Password)
   - Dashboard for authenticated users

2. **Backend Service** (Node.js + Express)
   - Port: 5000
   - RESTful API endpoints
   - User management and authentication logic
   - Database integration

3. **Authentication Service** (Node.js + Express)
   - Port: 5001
   - JWT token management
   - Token generation, verification, and revocation
   - Redis integration for token blacklisting

4. **Database Service** (PostgreSQL)
   - Port: 5432
   - User data storage
   - Authentication details
   - Audit logging

5. **Cache Service** (Redis)
   - Port: 6379
   - Token blacklisting
   - Session management

### Technology Stack

- **Frontend**: React 18, TypeScript, Axios
- **Backend**: Node.js, Express.js, PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **Containerization**: Docker, Docker Compose
- **Orchestration**: Kubernetes (Minikube)
- **Security**: Helmet, CORS, bcryptjs

## Features

### User Authentication
- ✅ User Registration (Signup)
- ✅ User Login
- ✅ Password Reset (Forgot Password)
- ✅ JWT-based Authentication
- ✅ Token Blacklisting (Logout)
- ✅ Protected Routes

### Application Features
- ✅ Responsive UI Design
- ✅ Microservices Architecture
- ✅ Containerized Deployment
- ✅ Kubernetes Orchestration
- ✅ Health Checks
- ✅ Load Balancing (3 replicas per service)
- ✅ Persistent Storage

## Project Structure

```
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts (Auth)
│   │   └── App.tsx         # Main application component
│   ├── Dockerfile          # Frontend Docker configuration
│   └── package.json        # Frontend dependencies
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── config/         # Database configuration
│   │   ├── utils/          # Utility functions
│   │   └── middleware/      # Express middleware
│   ├── Dockerfile          # Backend Docker configuration
│   └── package.json        # Backend dependencies
├── auth-service/           # Authentication microservice
│   ├── src/
│   │   └── server.js       # Auth service server
│   ├── Dockerfile          # Auth service Docker configuration
│   └── package.json        # Auth service dependencies
├── database/               # Database initialization
│   └── init.sql           # PostgreSQL schema and data
├── k8s/                   # Kubernetes configurations
│   ├── postgres-deployment.yaml
│   ├── redis-deployment.yaml
│   ├── backend-deployment.yaml
│   ├── auth-deployment.yaml
│   └── frontend-deployment.yaml
├── docker-compose.yml      # Local development setup
├── deploy.sh              # Deployment script
├── cleanup.sh             # Cleanup script
└── README.md              # This file
```

## Prerequisites

### Required Software
- Docker Desktop
- Minikube
- kubectl
- Node.js (for local development)

### System Requirements
- 4GB RAM minimum
- 2 CPU cores minimum
- 10GB free disk space

## Quick Start

### 1. Clone and Setup
```bash
git clone <repository-url>
cd microservices-app
```

### 2. Local Development (Docker Compose)
```bash
# Start all services locally
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# Auth Service: http://localhost:5001
```

### 3. Kubernetes Deployment (Minikube)
```bash
# Make scripts executable
chmod +x deploy.sh cleanup.sh

# Deploy to Minikube
./deploy.sh

# Access the application
# Get the URL from the deployment output
minikube service frontend-service --url
```

## Detailed Deployment Instructions

### Step 1: Start Minikube
```bash
minikube start --memory=4096 --cpus=2
```

### Step 2: Build Docker Images
```bash
# Set Docker environment to use Minikube's Docker daemon
eval $(minikube docker-env)

# Build images
docker build -t frontend-service:latest ./frontend
docker build -t backend-service:latest ./backend
docker build -t auth-service:latest ./auth-service
```

### Step 3: Deploy to Kubernetes
```bash
# Deploy database services first
kubectl apply -f k8s/postgres-deployment.yaml
kubectl apply -f k8s/redis-deployment.yaml

# Wait for databases to be ready
kubectl wait --for=condition=available --timeout=300s deployment/postgres-service
kubectl wait --for=condition=available --timeout=300s deployment/redis-service

# Deploy application services
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/auth-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

# Wait for all services to be ready
kubectl wait --for=condition=available --timeout=300s deployment/backend-service
kubectl wait --for=condition=available --timeout=300s deployment/auth-service
kubectl wait --for=condition=available --timeout=300s deployment/frontend-service
```

### Step 4: Access the Application
```bash
# Get frontend service URL
minikube service frontend-service --url

# Or get the NodePort directly
kubectl get service frontend-service
```

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Token verification
- `POST /api/auth/forgot-password` - Password reset request

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/` - Get all users (admin)

### Health Check Endpoints
- `GET /health` - Service health status

## Testing

### Test Credentials
- **Email**: admin@example.com
- **Password**: admin123

### Manual Testing Steps
1. Access the frontend URL
2. Try user registration with a new email
3. Login with the created account
4. Test password reset functionality
5. Access the dashboard after login
6. Test logout functionality

## Monitoring and Debugging

### View Logs
```bash
# View all pod logs
kubectl get pods
kubectl logs -f <pod-name>

# View specific service logs
kubectl logs -f deployment/frontend-service
kubectl logs -f deployment/backend-service
kubectl logs -f deployment/auth-service
```

### Check Service Status
```bash
# Check deployments
kubectl get deployments

# Check services
kubectl get services

# Check pods
kubectl get pods

# Describe a specific pod
kubectl describe pod <pod-name>
```

### Scale Services
```bash
# Scale frontend service to 5 replicas
kubectl scale deployment frontend-service --replicas=5

# Scale backend service to 3 replicas
kubectl scale deployment backend-service --replicas=3
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Security headers with Helmet
- Token blacklisting for logout
- Input validation with Joi
- SQL injection prevention

## Performance Optimizations

- Docker multi-stage builds
- Nginx caching for frontend
- Database indexing
- Connection pooling
- Health checks and readiness probes
- Resource limits and requests

## Troubleshooting

### Common Issues

1. **Minikube not starting**
   ```bash
   minikube delete
   minikube start --memory=4096 --cpus=2
   ```

2. **Docker images not found**
   ```bash
   eval $(minikube docker-env)
   docker build -t <service-name>:latest ./<service-directory>
   ```

3. **Database connection issues**
   ```bash
   kubectl logs deployment/postgres-service
   kubectl describe pod <postgres-pod-name>
   ```

4. **Services not accessible**
   ```bash
   kubectl get services
   minikube service frontend-service --url
   ```

### Cleanup
```bash
# Remove all resources
./cleanup.sh

# Or manually
kubectl delete -f k8s/
```

## Future Enhancements

- [ ] Add user roles and permissions
- [ ] Implement API rate limiting
- [ ] Add comprehensive logging
- [ ] Implement CI/CD pipeline
- [ ] Add monitoring and alerting
- [ ] Implement service mesh
- [ ] Add automated testing
- [ ] Implement blue-green deployments

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please contact the development team.
