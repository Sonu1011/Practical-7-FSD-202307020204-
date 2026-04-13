# Backend Setup

This `backend/` folder adds the PDF-required Express + MongoDB backend without changing the existing React frontend.

## Environment Setup

1. Copy `.env.example` to `.env`
2. Update the values if needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_practical
JWT_SECRET=mysecretkey
```

## Install and Run

```bash
cd backend
npm install
npm run dev
```

For a production-style run:

```bash
cd backend
npm start
```

## API Endpoints

- `GET /`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `POST /api/products`
- `POST /api/payment`
- `GET /uploads/:filename`

## Postman Flow

1. Register user

```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "test@gmail.com",
  "password": "123456"
}
```

2. Login user

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@gmail.com",
  "password": "123456"
}
```

Copy the `token` from the response.

3. Add product with token and image upload

```http
POST /api/products
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

Form fields:

- `name`: Product name
- `price`: Product price
- `image`: Upload a file

4. Get all products

```http
GET /api/products
```

5. Test payment API

```http
POST /api/payment
Content-Type: application/json

{
  "amount": 500
}
```

Positive amounts return success. Zero or negative amounts return `400`.
