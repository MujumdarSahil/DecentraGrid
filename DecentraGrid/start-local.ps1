# DecentraGrid Local Development Startup Script
# This script starts all services needed for local development

Write-Host "🚀 DecentraGrid Local Development Startup" -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""

$ErrorActionPreference = "Stop"

# Check if we're in the right directory
if (-not (Test-Path "README.md")) {
    Write-Host "❌ Please run this script from the DecentraGrid root directory" -ForegroundColor Red
    exit 1
}

# Function to check if port is in use
function Test-Port {
    param($Port)
    $connection = Test-NetConnection -ComputerName localhost -Port $Port -WarningAction SilentlyContinue
    return $connection.TcpTestSucceeded
}

# Function to wait for service
function Wait-ForService {
    param($Name, $Port, $MaxAttempts = 30)
    
    Write-Host "⏳ Waiting for $Name to start..." -ForegroundColor Yellow
    for ($i = 1; $i -le $MaxAttempts; $i++) {
        if (Test-Port -Port $Port) {
            Write-Host "✅ $Name started successfully!" -ForegroundColor Green
            return $true
        }
        Start-Sleep -Seconds 2
    }
    Write-Host "❌ $Name failed to start" -ForegroundColor Red
    return $false
}

# Step 1: Install dependencies if needed
Write-Host "📦 Checking dependencies..." -ForegroundColor Blue

$contractsNodeModules = "contracts\node_modules"
$backendNodeModules = "backend\node_modules"
$frontendNodeModules = "frontend\node_modules"

if (-not (Test-Path $contractsNodeModules)) {
    Write-Host "Installing contract dependencies..." -ForegroundColor Yellow
    Set-Location contracts
    npm install
    Set-Location ..
}

if (-not (Test-Path $backendNodeModules)) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

if (-not (Test-Path $frontendNodeModules)) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

# Step 2: Setup .env files if they don't exist
Write-Host "`n🔧 Setting up environment files..." -ForegroundColor Blue

if (-not (Test-Path "backend\.env")) {
    Copy-Item "backend\env.example" "backend\.env"
    Write-Host "✅ Created backend/.env" -ForegroundColor Green
}

if (-not (Test-Path "frontend\.env")) {
    Copy-Item "frontend\env.example" "frontend\.env"
    Write-Host "✅ Created frontend/.env" -ForegroundColor Green
}

# Update .env files for localhost
$backendEnv = Get-Content "backend\.env" -Raw
$backendEnv = $backendEnv -replace "ETHEREUM_NETWORK=.*", "ETHEREUM_NETWORK=localhost"
Set-Content "backend\.env" $backendEnv

$frontendEnv = Get-Content "frontend\.env" -Raw
$frontendEnv = $frontendEnv -replace "REACT_APP_ETHEREUM_NETWORK=.*", "REACT_APP_ETHEREUM_NETWORK=localhost"
Set-Content "frontend\.env" $frontendEnv

Write-Host "✅ Updated .env files for localhost" -ForegroundColor Green

# Step 3: Compile contracts
Write-Host "`n🔨 Compiling smart contracts..." -ForegroundColor Blue
Set-Location contracts
npm run compile
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Contract compilation failed" -ForegroundColor Red
    exit 1
}
Set-Location ..

# Step 4: Start Hardhat local node
Write-Host "`n⛓️  Starting Hardhat local blockchain node..." -ForegroundColor Blue

if (Test-Port -Port 8545) {
    Write-Host "⚠️  Port 8545 already in use. Assuming Hardhat node is already running." -ForegroundColor Yellow
} else {
    Write-Host "Starting Hardhat node in background..." -ForegroundColor Yellow
    Set-Location contracts
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run node" -WindowStyle Minimized
    Set-Location ..
    
    if (-not (Wait-ForService -Name "Hardhat Node" -Port 8545)) {
        Write-Host "❌ Failed to start Hardhat node" -ForegroundColor Red
        exit 1
    }
    
    # Wait a bit more for node to be fully ready
    Start-Sleep -Seconds 3
}

# Step 5: Deploy contracts to localhost
Write-Host "`n🚀 Deploying contracts to localhost..." -ForegroundColor Blue
Set-Location contracts
npm run deploy:local
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Contract deployment failed" -ForegroundColor Red
    Write-Host "Make sure Hardhat node is running: npm run node" -ForegroundColor Yellow
    exit 1
}
Set-Location ..

Write-Host "✅ Contracts deployed!" -ForegroundColor Green

# Step 6: Start MongoDB (check if running)
Write-Host "`n🗄️  Checking MongoDB..." -ForegroundColor Blue
if (Test-Port -Port 27017) {
    Write-Host "✅ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠️  MongoDB is not running on port 27017" -ForegroundColor Yellow
    Write-Host "Please start MongoDB manually or install it if not installed" -ForegroundColor Yellow
}

# Step 7: Start Backend
Write-Host "`n🖥️  Starting backend server..." -ForegroundColor Blue
if (Test-Port -Port 5000) {
    Write-Host "⚠️  Port 5000 already in use. Backend may already be running." -ForegroundColor Yellow
} else {
    Set-Location backend
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev" -WindowStyle Minimized
    Set-Location ..
    
    if (-not (Wait-ForService -Name "Backend API" -Port 5000)) {
        Write-Host "❌ Failed to start backend" -ForegroundColor Red
        exit 1
    }
}

# Step 8: Start Frontend
Write-Host "`n🎨 Starting frontend development server..." -ForegroundColor Blue
if (Test-Port -Port 3000) {
    Write-Host "⚠️  Port 3000 already in use. Frontend may already be running." -ForegroundColor Yellow
} else {
    Set-Location frontend
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start" -WindowStyle Minimized
    Set-Location ..
    
    Write-Host "Frontend is starting. It may take a moment to compile..." -ForegroundColor Yellow
}

# Summary
Write-Host ""
Write-Host "🎉 DecentraGrid is now running!" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Services:" -ForegroundColor White
Write-Host "• Hardhat Node: http://localhost:8545" -ForegroundColor Cyan
Write-Host "• Backend API: http://localhost:5000" -ForegroundColor Cyan
Write-Host "• Frontend App: http://localhost:3000" -ForegroundColor Cyan
Write-Host "• MongoDB: localhost:27017" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor White
Write-Host "1. Open http://localhost:3000 in your browser" -ForegroundColor Yellow
Write-Host "2. Add Hardhat network to MetaMask:" -ForegroundColor Yellow
Write-Host "   - Network Name: Hardhat Local" -ForegroundColor Gray
Write-Host "   - RPC URL: http://127.0.0.1:8545" -ForegroundColor Gray
Write-Host "   - Chain ID: 1337" -ForegroundColor Gray
Write-Host "   - Currency Symbol: ETH" -ForegroundColor Gray
Write-Host "3. Import a test account from Hardhat node" -ForegroundColor Yellow
Write-Host "4. Connect MetaMask and start using DecentraGrid!" -ForegroundColor Yellow
Write-Host ""
Write-Host "To stop all services, close the PowerShell windows or press Ctrl+C in each window." -ForegroundColor Gray
Write-Host ""
