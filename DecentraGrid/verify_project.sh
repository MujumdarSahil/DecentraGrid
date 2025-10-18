#!/bin/bash

# DecentraGrid Project Verification Script
# This script verifies that all components are working correctly

echo "🚀 DecentraGrid Project Verification Script"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $2 -eq 0 ]; then
        echo -e "${GREEN}✅ $1${NC}"
    else
        echo -e "${RED}❌ $1${NC}"
    fi
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    echo -e "${RED}❌ Please run this script from the DecentraGrid root directory${NC}"
    exit 1
fi

echo "📁 Checking project structure..."

# Check project structure
check_structure() {
    local structure_ok=0
    
    # Check main directories
    [ -d "contracts" ] && [ -d "backend" ] && [ -d "frontend" ] && [ -d "scripts" ] || structure_ok=1
    
    # Check contract files
    [ -f "contracts/EnergyMarket.sol" ] && [ -f "contracts/EToken.sol" ] && [ -f "contracts/hardhat.config.js" ] || structure_ok=1
    
    # Check backend files
    [ -f "backend/server.js" ] && [ -f "backend/package.json" ] && [ -d "backend/models" ] && [ -d "backend/routes" ] || structure_ok=1
    
    # Check frontend files
    [ -f "frontend/package.json" ] && [ -f "frontend/src/App.js" ] && [ -d "frontend/src/pages" ] || structure_ok=1
    
    print_status "Project structure" $structure_ok
    return $structure_ok
}

# Check Node.js installation
check_node() {
    if command -v node &> /dev/null; then
        local version=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
        if [ "$version" -ge 16 ]; then
            print_status "Node.js version (>=16)" 0
            return 0
        else
            print_status "Node.js version (>=16)" 1
            return 1
        fi
    else
        print_status "Node.js installation" 1
        return 1
    fi
}

# Check MongoDB installation
check_mongodb() {
    if command -v mongod &> /dev/null; then
        print_status "MongoDB installation" 0
        return 0
    else
        print_status "MongoDB installation" 1
        return 1
    fi
}

# Check Git installation
check_git() {
    if command -v git &> /dev/null; then
        print_status "Git installation" 0
        return 0
    else
        print_status "Git installation" 1
        return 1
    fi
}

# Check package.json files
check_package_files() {
    local packages_ok=0
    
    [ -f "contracts/package.json" ] || packages_ok=1
    [ -f "backend/package.json" ] || packages_ok=1
    [ -f "frontend/package.json" ] || packages_ok=1
    
    print_status "Package.json files" $packages_ok
    return $packages_ok
}

# Check environment files
check_env_files() {
    local env_ok=0
    
    [ -f "backend/env.example" ] || env_ok=1
    [ -f "frontend/env.example" ] || env_ok=1
    
    print_status "Environment example files" $env_ok
    return $env_ok
}

# Check if dependencies are installed
check_dependencies() {
    echo "📦 Checking dependencies..."
    
    # Check contracts dependencies
    if [ -d "contracts/node_modules" ]; then
        print_status "Contracts dependencies" 0
    else
        print_status "Contracts dependencies" 1
        print_warning "Run: cd contracts && npm install"
    fi
    
    # Check backend dependencies
    if [ -d "backend/node_modules" ]; then
        print_status "Backend dependencies" 0
    else
        print_status "Backend dependencies" 1
        print_warning "Run: cd backend && npm install"
    fi
    
    # Check frontend dependencies
    if [ -d "frontend/node_modules" ]; then
        print_status "Frontend dependencies" 0
    else
        print_status "Frontend dependencies" 1
        print_warning "Run: cd frontend && npm install"
    fi
}

# Check smart contract compilation
check_contracts() {
    echo "🔗 Checking smart contracts..."
    
    cd contracts
    
    if npx hardhat compile &> /dev/null; then
        print_status "Smart contracts compilation" 0
    else
        print_status "Smart contracts compilation" 1
        print_warning "Run: cd contracts && npx hardhat compile"
    fi
    
    cd ..
}

# Check backend server
check_backend() {
    echo "🖥️  Checking backend..."
    
    # Check if server.js is valid
    if node -c backend/server.js &> /dev/null; then
        print_status "Backend syntax" 0
    else
        print_status "Backend syntax" 1
    fi
    
    # Check if MongoDB is running
    if pgrep mongod &> /dev/null; then
        print_status "MongoDB running" 0
    else
        print_status "MongoDB running" 1
        print_warning "Start MongoDB: mongod"
    fi
}

# Check frontend build
check_frontend() {
    echo "🎨 Checking frontend..."
    
    cd frontend
    
    # Check if React app can build
    if npm run build &> /dev/null; then
        print_status "Frontend build" 0
    else
        print_status "Frontend build" 1
        print_warning "Run: cd frontend && npm run build"
    fi
    
    cd ..
}

# Check environment configuration
check_env_config() {
    echo "⚙️  Checking environment configuration..."
    
    # Check if .env files exist
    if [ -f "backend/.env" ]; then
        print_status "Backend .env file" 0
    else
        print_status "Backend .env file" 1
        print_warning "Copy backend/env.example to backend/.env and configure"
    fi
    
    if [ -f "frontend/.env" ]; then
        print_status "Frontend .env file" 0
    else
        print_status "Frontend .env file" 1
        print_warning "Copy frontend/env.example to frontend/.env and configure"
    fi
}

# Main verification function
main() {
    echo "Starting verification process..."
    echo ""
    
    local total_checks=0
    local passed_checks=0
    
    # Run all checks
    check_structure && ((passed_checks++))
    ((total_checks++))
    
    check_node && ((passed_checks++))
    ((total_checks++))
    
    check_mongodb && ((passed_checks++))
    ((total_checks++))
    
    check_git && ((passed_checks++))
    ((total_checks++))
    
    check_package_files && ((passed_checks++))
    ((total_checks++))
    
    check_env_files && ((passed_checks++))
    ((total_checks++))
    
    check_dependencies
    check_contracts
    check_backend
    check_frontend
    check_env_config
    
    echo ""
    echo "📊 Verification Summary"
    echo "======================"
    echo "Basic checks passed: $passed_checks/$total_checks"
    
    if [ $passed_checks -eq $total_checks ]; then
        echo -e "${GREEN}🎉 Project is ready for deployment!${NC}"
        echo ""
        echo "Next steps:"
        echo "1. Configure environment variables"
        echo "2. Deploy smart contracts to Sepolia"
        echo "3. Start MongoDB service"
        echo "4. Start backend server: cd backend && npm run dev"
        echo "5. Start frontend: cd frontend && npm start"
    else
        echo -e "${YELLOW}⚠️  Some checks failed. Please fix the issues above.${NC}"
    fi
    
    echo ""
    echo "📚 For detailed setup instructions, see COMPLETE_SETUP_GUIDE.md"
}

# Run main function
main
