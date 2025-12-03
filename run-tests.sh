#!/bin/bash

echo "Running Travel Orders Tests"
echo "==============================="
echo ""

echo "Running Feature Tests..."
docker-compose exec app php artisan test --testsuite=Feature

echo ""
echo "Tests completed!"
