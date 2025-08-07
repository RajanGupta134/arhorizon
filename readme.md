# AR Horizon AR App

An augmented reality backend service to support QR code-based AR campaigns with scan event recording and analytics.

---

## Tech Stack Used
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **QR Code Generation:** [qrcode](https://www.npmjs.com/package/qrcode)
- **Frontend:** (Not specified; can be integrated as needed)
- **API Type:** RESTful

---

## Features

- Generate QR codes dynamically for any given URL via API
- Record scan events with time spent and location info
- Track user agent and IP address from scan events for analytics
- Provide analytics data including:
  - Total number of scans
  - Number of unique users
  - Average time spent on AR content

---








## Setup Instructions

1. **Clone the repository**
# AR Horizon AR App

An augmented reality backend service to support QR code-based AR campaigns with scan event recording and analytics.

---




## Setup Instructions

1. **Clone the repository**
-git clone <repo-url>
-cd arhorizon


2. **Install dependencies**

3. **Configure environment variables**
Create a `.env` file in the root directory with the following (example):



4. **Start the server**
- For production:
  ```
  npm start
  ```
- For development (with auto-reload via nodemon):
  ```
  npm run dev
  ```

---

## API Endpoints

| Method | Endpoint         | Description                                         | Body / Query Params           |
|--------|------------------|-----------------------------------------------------|------------------------------|
| POST   | `/scan`          | Record a scan event with time and location data     | `{ timeSpent, location }`     |
| GET    | `/analytics`     | Retrieve aggregated analytics                        | None                         |
| GET    | `/analytics/qr`  | Generate a QR code image for a supplied URL         | `?url=<your-url>`             |

---

## What’s Working

- Dynamic QR code generation via REST endpoint
- Recording scan events including:
- Time spent per scan
- User location and user agent
- Providing analytics to assess campaign effectiveness:
- Total scans
- Unique user count
- Average engagement time

---

## Known Limitations

- Frontend integration is not included in this repository
- API lacks authentication and rate limiting mechanisms (to be implemented in production)
- Error handling and validation could be enhanced further for robustness

---

## Bonus Implementations

- Tracking of user agent and client location enriches analytics quality
- QR code endpoint simplifies integration with marketing campaigns

---

## Additional Notes

- Ensure your MongoDB instance is accessible to the backend using the URI set in `.env`.
- For local development, run the backend on `localhost` ensuring CORS settings allow frontend communication.
- Integrate this backend with your frontend AR app (e.g., React + MindAR.js) to record live scan data and fetch analytics dynamically.

---

## Contact & Support

For any issues, questions, or feature requests, please contact:

- **Project Maintainer:** [Rajan Kumar Gupta]
- **GitHub:** [[(https://github.com/RajanGupta134/arhorizon)]]
---

Thank you for using **AR Horizon AR App**.  
Happy Augmenting!
