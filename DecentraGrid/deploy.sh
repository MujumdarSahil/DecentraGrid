#!/bin/bash

# DecentraGrid Quick Deployment Script
# This script automates the deployment process for DecentraGrid

echo "🚀 DecentraGrid Quick Deployment Script"
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
BACKEND_PORT=5000
FRONTEND_PORT=3000
MONGODB_PORT=27017

# Function to print colored output
print_status() {
    if [ $2 -eq 0 ]; then
        echo -e "${GREEN}✅ $1${NC}"
    else
        echo -e "${RED}❌ $1${NC}"
    fi
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Function to check if port is available
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null; then
        return 1
    else
        return 0
    fi
}

# Function to wait for service
wait_for_service() {
    local service_name=$1
    local port=$2
    local max_attempts=30
    local attempt=0
    
    print_info "Waiting for $service_name to start..."
    
    while [ $attempt -lt $max_attempts ]; do
        if curl -s "http://localhost:$port" &> /dev/null; then
            print_status "$service_name started" 0
            return 0
        fi
        sleep 2
        ((attempt++))
    done
    
    print_status "$service_name failed to start" 1
    return 1
}

# Function to install dependencies
install_dependencies() {
    print_info "Installing dependencies..."
    
    # Install contracts dependencies
    if [ -d "contracts" ]; then
        print_info "Installing contract dependencies..."
        cd contracts
        npm install
        cd ..
        print_status "Contract dependencies installed" $?
    fi
    
    # Install backend dependencies
    if [ -d "backend" ]; then
        print_info "Installing backend dependencies..."
        cd backend
        npm install
        cd ..
        print_status "Backend dependencies installed" $?
    fi
    
    # Install frontend dependencies
    if [ -d "frontend" ]; then
        print_info "Installing frontend dependencies..."
        cd frontend
        npm install
        cd ..
        print_status "Frontend dependencies installed" $?
    fi
}

# Function to setup environment files
setup_environment() {
    print_info "Setting up environment files..."
    
    # Setup backend environment
    if [ -f "backend/env.example" ] && [ ! -f "backend/.env" ]; then
        cp backend/env.example backend/.env
        print_status "Backend .env file created" 0
        print_warning "Please edit backend/.env with your configuration"
    fi
    
    # Setup frontend environment
    if [ -f "frontend/env.example" ] && [ ! -f "frontend/.env" ]; then
        cp frontend/env.example frontend/.env
        print_status "Frontend .env file created" 0
        print_warning "Please edit frontend/.env with your configuration"
    fi
}

# Function to start MongoDB
start_mongodb() {
    print_info "Starting MongoDB..."
    
    if command -v mongod &> /dev/null; then
        if check_port $MONGODB_PORT; then
            mongod --fork --logpath /tmp/mongod.log
            sleep 3
            if check_port $MONGODB_PORT; then
                print_status "MongoDB started" 0
            else
                print_status "MongoDB failed to start" 1
                return 1
            fi
        else
            print_status "MongoDB already running" 0
        fi
    else
        print_status "MongoDB not installed" 1
        return 1
    fi
}

# Function to compile contracts
compile_contracts() {
    print_info "Compiling smart contracts..."
    
    if [ -d "contracts" ]; then
        cd contracts
        npx hardhat compile
        local compile_result=$?
        cd ..
        print_status "Smart contracts compiled" $compile_result
        return $compile_result
    else
        print_status "Contracts directory not found" 1
        return 1
    fi
}

# Function to start backend
start_backend() {
    print_info "Starting backend server..."
    
    if [ -d "backend" ]; then
        if check_port $BACKEND_PORT; then
            cd backend
            npm run dev &
            BACKEND_PID=$!
            cd ..
            
            if wait_for_service "Backend API" $BACKEND_PORT; then
                print_status "Backend server started" 0
                return 0
            else
                print_status "Backend server failed to start" 1
                return 1
            fi
        else
            print_status "Port $BACKEND_PORT is already in use" 1
            return 1
        fi
    else
        print_status "Backend directory not found" 1
        return 1
    fi
}

# Function to start frontend
start_frontend() {
    print_info "Starting frontend development server..."
    
    if [ -d "frontend" ]; then
        if check_port $FRONTEND_PORT; then
            cd frontend
            npm start &
            FRONTEND_PID=$!
            cd ..
            
            if wait_for_service "Frontend App" $FRONTEND_PORT; then
                print_status "Frontend server started" 0
                return 0
            else
                print_status "Frontend server failed to start" 1
                return 1
            fi
        else
            print_status "Port $FRONTEND_PORT is already in use" 1
            return 1
        fi
    else
        print_status "Frontend directory not found" 1
        return 1
    fi
}

# Function to cleanup on exit
cleanup() {
    print_info "Cleaning up..."
    
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID 2>/dev/null
        print_status "Backend server stopped" 0
    fi
    
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null
        print_status "Frontend server stopped" 0
    fi
    
    # Stop MongoDB if we started it
    if [ ! -z "$MONGODB_STARTED" ]; then
        pkill mongod 2>/dev/null
        print_status "MongoDB stopped" 0
    fi
}

# Set trap for cleanup
trap cleanup EXIT

# Main deployment function
main() {
    echo "Starting DecentraGrid deployment..."
    echo ""
    
    # Check if we're in the right directory
    if [ ! -f "README.md" ]; then
        echo -e "${RED}❌ Please run this script from the DecentraGrid root directory${NC}"
        exit 1
    fi
    
    # Step 1: Install dependencies
    install_dependencies
    
    # Step 2: Setup environment files
    setup_environment
    
    # Step 3: Start MongoDB
    if start_mongodb; then
        MONGODB_STARTED=1
    else
        echo -e "${RED}❌ Failed to start MongoDB. Please start it manually.${NC}"
        exit 1
    fi
    
    # Step 4: Compile contracts
    if ! compile_contracts; then
        echo -e "${RED}❌ Failed to compile contracts. Please check the errors above.${NC}"
        exit 1
    fi
    
    # Step 5: Start backend
    if ! start_backend; then
        echo -e "${RED}❌ Failed to start backend. Please check the errors above.${NC}"
        exit 1
    fi
    
    # Step 6: Start frontend
    if ! start_frontend; then
        echo -e "${RED}❌ Failed to start frontend. Please check the errors above.${NC}"
        exit 1
    fi
    
    echo ""
    echo "🎉 DecentraGrid is now running!"
    echo "=============================="
    echo ""
    echo "Services:"
    echo "• Backend API: http://localhost:$BACKEND_PORT"
    echo "• Frontend App: http://localhost:$FRONTEND_PORT"
    echo "• MongoDB: localhost:$MONGODB_PORT"
    echo ""
    echo "Next steps:"
    echo "1. Open http://localhost:$FRONTEND_PORT in your browser"
    echo "2. Connect your MetaMask wallet"
    echo "3. Register/Login to the platform"
    echo "4. Deploy smart contracts to Sepolia testnet"
    echo "5. Start trading energy!"
    echo ""
    echo "Press Ctrl+C to stop all services"
    
    # Wait for user interrupt
    while true; do
        sleep 1
    done
}

# Run main function
main
