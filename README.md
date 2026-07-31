# GVMC Tax Sentinel

Build a production-ready, enterprise-grade full-stack web application called "GVMC Property Tax Default Early Intervention System" for the HackYatra government hackathon conducted by GVMC.

The application should look like a real government SaaS platform, not a college project. Use clean architecture, reusable components, responsive design, and enterprise development standards.

## Tech Stack

Frontend:

- React 19

- TypeScript

- Vite

- Tailwind CSS

- shadcn/ui

- React Router

- TanStack Query

- Recharts

- Lucide React

Backend:

- FastAPI (prepare project structure only)

Database:

- PostgreSQL (configuration only)

Machine Learning:

- Placeholder only (do not implement yet)

---

## Objective

The system helps GVMC Revenue identify property owners who are likely to default on property tax before the due date using AI prediction. This project must be scalable, maintainable, responsive, and capable of supporting future production deployment.

---

## Create Project Foundation

Generate a professional enterprise folder structure.

Configure:

- React Routing

- API Service Layer

- Environment Variables

- Theme Provider

- Layout Components

- Reusable Components

- Feature-based Architecture

Do not implement business logic or backend APIs yet.

---

## Authentication

Create a modern Login Page UI only.

Include:

- Government branding

- Username

- Password

- Remember Me

- Login Button

- Forgot Password

- Responsive Layout

---

## Dashboard Layout

Create:

- Sidebar

- Top Navbar

- Notification Icon

- Search Bar

- User Profile Dropdown

- Theme Toggle

- Breadcrumb

- Footer

Sidebar Menu:

- Dashboard

- Properties

- AI Predictions

- Analytics

- SMS Notifications

- Reports

- Settings

- Help

---

## Dashboard Cards

Display the following KPI cards using realistic mock data:

- Total Properties

- Total Tax Collection

- Outstanding Tax

- Critical Risk (Probability ≥ 0.90)

- High Risk (Probability 0.70–0.89)

- Medium Risk (Probability 0.40–0.69)

- Low Risk (Probability < 0.40)

- Today's Alerts

- SMS Sent Today

- Collection Efficiency

Each card should include:

- Icon

- Value

- Percentage Change

- Small Trend Indicator

---

## Charts

Create professional charts using mock data.

Include:

- Monthly Property Tax Collection

- Monthly Prediction Trend

- Risk Distribution

- Ward-wise Collection

- Zone-wise Collection

- Outstanding Tax Trend

- Collection Efficiency Trend

---

## Property Management

Create a professional Property Management page.

Columns:

- Property ID

- Assessment Number

- Owner Name

- Mobile Number

- Ward

- Zone

- Tax Amount

- Outstanding Amount

- Due Date

- Last Payment Date

- Delay Days

- Previous Late Payments

- Prediction Score

- Risk Category

- Payment Status

Features:

- Global Search

- Advanced Filters

- Sorting

- Pagination

- CSV Export

- Responsive Table

Populate the table with realistic mock data.

---

## Analytics

Create Analytics page UI.

Include:

- Ward Ranking

- Zone Ranking

- Revenue Trend

- Defaulter Trend

- Risk Heat Map (placeholder)

- Collection Efficiency

- AI Prediction Summary

---

## SMS Module

Create UI only.

Include:

- High Risk List

- Critical Risk List

- SMS Preview

- Bulk SMS

- SMS History

- SMS Status

---

## Reports

Create Reports page.

Include:

- Monthly Reports

- Ward Reports

- Zone Reports

- Export PDF Button

- Export CSV Button

---

## Settings

Create Settings UI.

Include:

- Profile

- Theme

- Notification Settings

- Risk Threshold Placeholder

- System Settings

---

## Help

Create Help page.

Include:

- FAQ

- Contact Support

- Documentation Placeholder

---

## UI Design

Theme:

- Government Professional

- Blue Primary

- White Background

- Green Accent

- Clean Typography

- Soft Shadows

- Rounded Cards

- Modern Minimal Design

Use smooth animations.

Fully Responsive:

- Desktop

- Tablet

- Mobile

---

## Performance

Prepare the frontend to support 100+ concurrent users.

Use:

- Lazy Loading

- Code Splitting

- Memoization

- Reusable Components

- Feature-based Folder Structure

- Optimized Rendering

- API Service Layer

- Efficient State Management

Avoid duplicate code.

---

## Important

Do NOT implement:

- Backend Business Logic

- Machine Learning Model

- Database Tables

- SMS API

- Authentication Backend

Generate only the complete production-ready frontend foundation, project architecture, routing, layouts, reusable components, dashboard pages, and realistic mock data.

At the end, explain the folder structure and architecture before generating the code.Before generating the code, first explain the folder structure and overall architecture. Then generate the project step by step instead of generating everything at once.Continue the existing GVMC Property Tax Default Early Intervention System project.

Do not recreate the frontend.

Keep the existing UI exactly as it is.

Now implement the complete backend architecture, database integration, AI prediction engine, and API communication.

This should be production-ready and optimized for handling 100+ concurrent users.

======================================

BACKEND

======================================

Use FastAPI.

Create a clean architecture.

Structure:

backend/

  app/

    api/

    core/

    models/

    schemas/

    services/

    repositories/

    middleware/

    utils/

    database/

    ml/

    routers/

Use:

FastAPI

SQLAlchemy

Pydantic

Alembic

Async APIs

Connection Pooling

CORS

Validation

Exception Handling

Logging

======================================

DATABASE

======================================

Use PostgreSQL.

Create tables:

Users

Properties

PaymentHistory

Predictions

SMSHistory

AuditLogs

Each Property should contain:

Property ID

Assessment Number

Owner Name

Owner Mobile

Address

Ward

Zone

Tax Amount

Outstanding Amount

Due Date

Last Payment Date

Previous Delay Days

Late Payments Count

Current Status

Create indexes for:

Assessment Number

Ward

Zone

Owner Mobile

Prediction Score

Generate realistic mock data for 5000+ properties.

======================================

AI PREDICTION

======================================

Use Python Scikit-learn.

Algorithm:

Random Forest Classifier.

Features:

Outstanding Amount

Delay Days

Previous Late Payments

Property Tax Amount

Ward

Zone

Years of Payment History

Prediction Output:

Risk Probability

Risk Category

Critical Risk (>=0.90)

High Risk (0.70-0.89)

Medium Risk (0.40-0.69)

Low Risk (<0.40)

Save model as model.pkl.

Load model once during application startup.

Do not retrain the model for every request.

======================================

API ENDPOINTS

======================================

Create REST APIs.

GET /dashboard

GET /properties

GET /property/{id}

POST /predict

GET /analytics

GET /reports

POST /send-sms

GET /sms-history

POST /bulk-sms

GET /risk-summary

======================================

DASHBOARD API

======================================

Return:

Total Properties

Collection Amount

Outstanding Tax

Critical Risk Count

High Risk Count

Medium Risk Count

Low Risk Count

Today's Alerts

SMS Sent

Charts Data

======================================

PROPERTY API

======================================

Support:

Pagination

Filtering

Sorting

Search

CSV Export

======================================

AI API

======================================

When user clicks "Run Prediction"

Return:

Prediction Score

Probability

Risk Category

Reason

Recommended Action

======================================

SMS

======================================

Create SMS service interface.

Generate placeholder implementation.

Do not integrate real SMS gateway.

Return simulated success response.

======================================

PERFORMANCE

======================================

Support at least 100 concurrent users.

Use:

Async FastAPI

Connection Pooling

Optimized SQL Queries

Indexes

Pagination

Caching Ready Architecture

Avoid duplicate API calls.

======================================

SECURITY

======================================

Input Validation

SQL Injection Protection

Environment Variables

Secure API Design

======================================

CONNECT FRONTEND

======================================

Connect every existing dashboard page to the backend APIs.

Replace mock data with API responses.

======================================

IMPORTANT

======================================

Do not change the existing UI.

Keep the same design.

Generate complete backend code.

Generate database schema.

Generate mock dataset.

Generate ML code.

Generate APIs.

Generate integration.

Generate Docker configuration.

Generate requirements.txt.

Generate README explaining how to run frontend and backend locally.

The application should be hackathon-ready, production-ready, scalable, and maintainable.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f2a417db-7007-4f9b-bc2b-15a1873d8a52).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
