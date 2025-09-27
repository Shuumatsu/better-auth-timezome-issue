#!/bin/bash

# Simple script to test Better Auth magic link signin

EMAIL="test@example.com"
SERVER_URL="http://localhost:3000"

echo "Sending magic link to: $EMAIL"

curl -X POST "$SERVER_URL/auth/sign-in/magic-link" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\"}" \
  -v

echo ""
echo "Check the console logs for the magic link URL"