#!/bin/bash

set -e  # Exit on error

echo "Setting up Travel Orders Management System"
echo "=============================================="
echo ""

# Step 1: Clean previous setup
echo "Step 1: Cleaning previous setup..."
docker-compose down -v 2>/dev/null || true
echo "[OK] Clean complete"

# Step 2: Create .env file
echo ""
echo "Step 2: Creating .env file for backend..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "[OK] .env file created"
else
    echo "[WARN] .env file already exists, skipping"
fi

# Step 3: Install and build frontend
echo ""
echo "Step 3: Installing frontend dependencies..."
cd frontend
npm install
echo ""
echo "Step 4: Building frontend..."
npm run build
cd ..

# Step 5: Building containers...
echo ""
echo "Step 5: Building containers..."
docker-compose build

echo ""
echo "Cleaning intermediate images..."
docker image prune -f > /dev/null 2>&1
docker images -f "dangling=true" -q | xargs -r docker rmi 2>/dev/null || true
echo "[OK] Cleanup complete"

# Step 6: Install backend dependencies
echo ""
echo "Step 6: Installing backend dependencies..."
docker-compose run --rm app composer install

# Step 7: Fix storage permissions
echo ""
echo "Step 7: Fixing storage permissions..."
docker-compose run --rm app chmod -R 775 storage bootstrap/cache
docker-compose run --rm app chown -R www-data:www-data storage bootstrap/cache
echo "[OK] Permissions fixed"

# Step 8: Generate keys
echo ""
echo "Step 8: Generating application key..."
docker-compose run --rm app php artisan key:generate

echo ""
echo "Step 9: Generating JWT secret..."
docker-compose run --rm app php artisan jwt:secret --force

# Step 10: Start containers
echo ""
echo "Step 10: Starting containers..."
docker-compose up -d

# Step 11: Wait for database
echo ""
echo "Step 11: Waiting for database to be ready..."
sleep 15

# Step 12: Run migrations
echo ""
echo "Step 12: Running migrations..."
docker-compose exec -T app php artisan migrate --force

# Step 13: Seed database
echo ""
echo "Step 13: Seeding database..."
docker-compose exec -T app php artisan db:seed

# Step 14: Final permission check
echo ""
echo "Step 14: Final permission check..."
docker-compose exec -T app chmod -R 775 storage bootstrap/cache
docker-compose exec -T app chown -R www-data:www-data storage bootstrap/cache
echo "[OK] Final permissions applied"

# Step 15: Final cleanup
echo ""
echo "Step 15: Cleaning up unused images..."
docker image prune -f > /dev/null 2>&1
docker images -f "dangling=true" -q | xargs -r docker rmi 2>/dev/null || true
echo "[OK] Cleanup complete"

echo ""
echo "=============================================="
echo "[OK] Setup complete!"
echo ""
echo "Access the application:"
echo "   Produção: http://localhost (porta 80)"
echo "   Dev: cd frontend && npm run dev (porta 5173)"
echo "   Backend API: http://localhost:8000/api"
echo ""
echo "Test users:"
echo "   Admin: admin@example.com / password"
echo "   User: user@example.com / password"
echo ""
echo "Run tests:"
echo "   docker-compose exec app php artisan test"
echo ""
