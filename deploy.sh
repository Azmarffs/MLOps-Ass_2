#!/bin/bash

# MLOps Assignment #2 - Deployment Script for Minikube
# This script builds Docker images and deploys the microservices application to Minikube

set -e

echo "🚀 Starting MLOps Assignment #2 Deployment..."

# Check if Minikube is running
if ! minikube status > /dev/null 2>&1; then
    echo "❌ Minikube is not running. Starting Minikube..."
    minikube start --memory=4096 --cpus=2
fi

# Set Docker environment to use Minikube's Docker daemon
echo "🔧 Setting up Docker environment..."
eval $(minikube docker-env)

# Build Docker images
echo "🏗️ Building Docker images..."

echo "Building frontend-service..."
docker build -t frontend-service:latest ./frontend

echo "Building backend-service..."
docker build -t backend-service:latest ./backend

echo "Building auth-service..."
docker build -t auth-service:latest ./auth-service

echo "✅ All Docker images built successfully!"

# Apply Kubernetes configurations
echo "📦 Deploying to Kubernetes..."

echo "Deploying PostgreSQL..."
kubectl apply -f k8s/postgres-deployment.yaml

echo "Deploying Redis..."
kubectl apply -f k8s/redis-deployment.yaml

echo "Waiting for database services to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/postgres-service
kubectl wait --for=condition=available --timeout=300s deployment/redis-service

echo "Deploying backend-service..."
kubectl apply -f k8s/backend-deployment.yaml

echo "Deploying auth-service..."
kubectl apply -f k8s/auth-deployment.yaml

echo "Deploying frontend-service..."
kubectl apply -f k8s/frontend-deployment.yaml

echo "Waiting for all services to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/backend-service
kubectl wait --for=condition=available --timeout=300s deployment/auth-service
kubectl wait --for=condition=available --timeout=300s deployment/frontend-service

# Get service information
echo "📊 Deployment Status:"
kubectl get deployments
kubectl get services
kubectl get pods

# Get frontend service URL
FRONTEND_NODEPORT=$(kubectl get service frontend-service -o jsonpath='{.spec.ports[0].nodePort}')
MINIKUBE_IP=$(minikube ip)

echo ""
echo "🎉 Deployment completed successfully!"
echo ""
echo "📱 Application Access:"
echo "Frontend URL: http://$MINIKUBE_IP:$FRONTEND_NODEPORT"
echo ""
echo "🔍 Useful Commands:"
echo "View logs: kubectl logs -f deployment/frontend-service"
echo "Scale services: kubectl scale deployment frontend-service --replicas=5"
echo "Delete deployment: kubectl delete -f k8s/"
echo ""
echo "📋 Test Credentials:"
echo "Email: admin@example.com"
echo "Password: admin123"
echo ""
echo "Happy testing! 🚀"
