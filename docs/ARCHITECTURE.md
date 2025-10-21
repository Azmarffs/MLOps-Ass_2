# Architecture Diagram - MLOps Assignment #2

## Microservices Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                        │
└─────────────────────┬───────────────────────────────────────────┘
                      │ HTTP/HTTPS
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                    FRONTEND SERVICE                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ React + TypeScript Application                          │   │
│  │ - Login/Signup/Forgot Password UI                       │   │
│  │ - Dashboard for authenticated users                     │   │
│  │ - JWT token management                                  │   │
│  │ - Responsive design                                     │   │
│  └─────────────────────────────────────────────────────────┘   │
│  Port: 3000 (Docker) / 80 (Kubernetes)                        │
│  Replicas: 3                                                   │
└─────────────────────┬───────────────────────────────────────────┘
                      │ API Calls
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                    BACKEND SERVICE                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Node.js + Express API                                    │   │
│  │ - User management endpoints                              │   │
│  │ - Authentication logic                                   │   │
│  │ - Database integration                                  │   │
│  │ - Input validation                                      │   │
│  └─────────────────────────────────────────────────────────┘   │
│  Port: 5000                                                     │
│  Replicas: 3                                                   │
└─────────────────────┬───────────────────────────────────────────┘
                      │ JWT Operations
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                  AUTHENTICATION SERVICE                        │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ JWT Token Management                                     │   │
│  │ - Token generation                                      │   │
│  │ - Token verification                                    │   │
│  │ - Token revocation (blacklisting)                       │   │
│  │ - Token refresh                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│  Port: 5001                                                     │
│  Replicas: 3                                                   │
└─────────────────────┬───────────────────────────────────────────┘
                      │ Cache Operations
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                      REDIS SERVICE                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ In-Memory Cache                                         │   │
│  │ - Token blacklist                                       │   │
│  │ - Session management                                    │   │
│  │ - Temporary data storage                               │   │
│  └─────────────────────────────────────────────────────────┘   │
│  Port: 6379                                                     │
│  Replicas: 1                                                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE SERVICE                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ PostgreSQL Database                                     │   │
│  │ - User data storage                                     │   │
│  │ - Authentication details                                │   │
│  │ - Audit logs                                           │   │
│  │ - Persistent storage                                   │   │
│  └─────────────────────────────────────────────────────────┘   │
│  Port: 5432                                                     │
│  Replicas: 1                                                    │
└─────────────────────────────────────────────────────────────────┘

## Data Flow

1. **User Registration/Login Flow:**
   Client → Frontend → Backend → Database
   Backend → Auth Service → Redis (for token management)

2. **Authentication Flow:**
   Client → Frontend → Backend → Auth Service → Redis
   Auth Service → Backend → Frontend → Client

3. **Password Reset Flow:**
   Client → Frontend → Backend → Database → Email Service

## Service Communication

- **Frontend ↔ Backend**: REST API calls
- **Backend ↔ Auth Service**: JWT operations
- **Auth Service ↔ Redis**: Cache operations
- **Backend ↔ Database**: SQL queries
- **All Services**: Health checks and monitoring

## Security Layers

1. **Network Security**: Kubernetes network policies
2. **Application Security**: JWT tokens, bcrypt hashing
3. **Data Security**: Encrypted connections, input validation
4. **Infrastructure Security**: Container security, resource limits

## Scalability Features

- **Horizontal Scaling**: 3 replicas per service
- **Load Balancing**: Kubernetes service load balancing
- **Health Checks**: Liveness and readiness probes
- **Resource Management**: CPU and memory limits
- **Persistent Storage**: PVC for database and cache
