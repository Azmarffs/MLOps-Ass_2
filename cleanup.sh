#!/bin/bash

# Cleanup script for MLOps Assignment #2
# This script removes all deployed resources from Minikube

set -e

echo "🧹 Cleaning up MLOps Assignment #2 deployment..."

# Delete Kubernetes resources
echo "Deleting Kubernetes deployments and services..."
kubectl delete -f k8s/ --ignore-not-found=true

# Wait for resources to be deleted
echo "Waiting for resources to be deleted..."
kubectl wait --for=delete --timeout=60s deployment/frontend-service || true
kubectl wait --for=delete --timeout=60s deployment/backend-service || true
kubectl wait --for=delete --timeout=60s deployment/auth-service || true
kubectl wait --for=delete --timeout=60s deployment/postgres-service || true
kubectl wait --for=delete --timeout=60s deployment/redis-service || true

# Delete persistent volume claims
echo "Deleting persistent volume claims..."
kubectl delete pvc postgres-pvc redis-pvc --ignore-not-found=true

# Delete config maps
echo "Deleting config maps..."
kubectl delete configmap postgres-init-sql --ignore-not-found=true

# Clean up Docker images (optional)
read -p "Do you want to remove Docker images? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Removing Docker images..."
    docker rmi frontend-service:latest backend-service:latest auth-service:latest || true
fi

echo "✅ Cleanup completed successfully!"
echo ""
echo "To completely reset Minikube:"
echo "minikube delete"
echo "minikube start"
