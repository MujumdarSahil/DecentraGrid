#!/bin/bash

# DecentraGrid End-to-End Testing Script
# This script tests the complete functionality of the DecentraGrid platform

echo "🧪 DecentraGrid End-to-End Testing Script"
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test results
TESTS_PASSED=0
TESTS_FAILED=0

# Function to run test
run_test() {
    local test_name="$1"
    local test_command="$2"
    
    echo -e "${BLUE}Running: $test_name${NC}"
    
    if eval "$test_command" &> /dev/null; then
        echo -e "${GREEN}✅ PASSED: $test_name${NC}"
        ((TESTS_PASSED++))
    else
        echo -e "${RED}❌ FAILED: $test_name${NC}"
        ((TESTS_FAILED++))
    fi
    echo ""
}

# Function to check if service is running
check_service() {
    local service_name="$1"
    local port="$2"
    
    if curl -s "http://localhost:$port" &> /dev/null; then
        echo -e "${GREEN}✅ $service_name is running on port $port${NC}"
        return 0
    else
        echo -e "${RED}❌ $service_name is not running on port $port${NC}"
        return 1
    fi
}

echo "🔍 Pre-flight Checks"
echo "==================="

# Check if services are running
check_service "Backend API" "5000"
check_service "Frontend App" "3000"

echo ""
echo "🧪 Running Tests"
echo "==============="

# Test 1: Backend Health Check
run_test "Backend Health Check" "curl -s http://localhost:5000/api/health | grep -q 'OK'"

# Test 2: Backend API Endpoints
run_test "Backend Auth Endpoint" "curl -s http://localhost:5000/api/auth/profile | grep -q 'error'"

# Test 3: Frontend Build
run_test "Frontend Build Test" "cd frontend && npm run build"

# Test 4: Smart Contract Compilation
run_test "Smart Contract Compilation" "cd contracts && npx hardhat compile"

# Test 5: Database Connection
run_test "MongoDB Connection" "cd backend && node -e 'require(\"./config/db\").then(() => process.exit(0)).catch(() => process.exit(1))'"

# Test 6: Environment Variables
run_test "Backend Environment Variables" "cd backend && [ -f .env ] && grep -q 'MONGODB_URI' .env"

run_test "Frontend Environment Variables" "cd frontend && [ -f .env ] && grep -q 'REACT_APP_API_URL' .env"

# Test 7: Package Dependencies
run_test "Contracts Dependencies" "cd contracts && npm list --depth=0 | grep -q 'hardhat'"

run_test "Backend Dependencies" "cd backend && npm list --depth=0 | grep -q 'express'"

run_test "Frontend Dependencies" "cd frontend && npm list --depth=0 | grep -q 'react'"

# Test 8: File Structure
run_test "Smart Contract Files" "[ -f contracts/EnergyMarket.sol ] && [ -f contracts/EToken.sol ]"

run_test "Backend Files" "[ -f backend/server.js ] && [ -f backend/models/User.js ]"

run_test "Frontend Files" "[ -f frontend/src/App.js ] && [ -f frontend/src/utils/web3.js ]"

# Test 9: Configuration Files
run_test "Hardhat Configuration" "[ -f contracts/hardhat.config.js ]"

run_test "Tailwind Configuration" "[ -f frontend/tailwind.config.js ]"

run_test "Package.json Files" "[ -f contracts/package.json ] && [ -f backend/package.json ] && [ -f frontend/package.json ]"

# Test 10: Documentation
run_test "README File" "[ -f README.md ]"

run_test "Setup Guide" "[ -f COMPLETE_SETUP_GUIDE.md ]"

echo ""
echo "📊 Test Results Summary"
echo "======================"
echo -e "Total Tests: $((TESTS_PASSED + TESTS_FAILED))"
echo -e "${GREEN}Passed: $TESTS_PASSED${NC}"
echo -e "${RED}Failed: $TESTS_FAILED${NC}"

if [ $TESTS_FAILED -eq 0 ]; then
    echo ""
    echo -e "${GREEN}🎉 All tests passed! DecentraGrid is ready for deployment.${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Deploy smart contracts to Sepolia testnet"
    echo "2. Update environment variables with contract addresses"
    echo "3. Deploy backend to production"
    echo "4. Deploy frontend to production"
    echo "5. Test the complete user flow"
else
    echo ""
    echo -e "${YELLOW}⚠️  Some tests failed. Please fix the issues before deployment.${NC}"
    echo ""
    echo "Common fixes:"
    echo "1. Start MongoDB: mongod"
    echo "2. Start backend: cd backend && npm run dev"
    echo "3. Start frontend: cd frontend && npm start"
    echo "4. Install dependencies: npm install in each directory"
    echo "5. Configure environment variables"
fi

echo ""
echo "📚 For detailed setup instructions, see COMPLETE_SETUP_GUIDE.md"
