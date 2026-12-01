# EduManage

EduManage is a school administration dashboard for bringing student records, teaching staff, attendance, examinations, fees, and school communications into one workspace.

## Features

- School overview with student, staff, attendance, and fee-collection summaries
- Attendance chart, upcoming events, recent activity, and a student directory
- Student search, CSV export, and an interactive add-student form
- Teacher directory with teacher creation and search
- Daily attendance register with editable student statuses and attendance totals
- Exam scheduling, status tracking, and completion actions
- Fee invoice filtering, payment recording, and live collection totals
- Message inbox with read tracking, compose, and reply workflows
- Responsive dashboard layout with dedicated navigation for academic and administrative areas

The current interface uses in-memory sample data for demonstration; changes reset when the page reloads. Authentication, role-based access, and persistent API/database storage are not configured yet.

## Technology

- Next.js App Router
- React and TypeScript
- Tailwind CSS 4
- PostgreSQL and Prisma are planned for persistent school data; no database connection is included yet.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
