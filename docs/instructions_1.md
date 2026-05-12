# TEDxYola Repository System

## Product Summary

We are building a centralized internal platform for managing TEDxYola operations and institutional records.

The platform should function as:
- A speaker archive
- Event operations dashboard
- Ticketing/check-in system
- Sponsor/vendor CRM
- Media repository

The initial goal is to design and prototype the platform using demo/mock data with:
- Next.js
- Tailwind CSS

---

# Core Modules

## 1. Dashboard

Main overview page showing:
- Total speakers
- Upcoming events
- Ticket sales
- Venue check-ins
- Sponsors
- Vendors
- Recent activities
- Analytics cards/charts

---

## 2. Events Module

Manage TEDxYola editions/events.

### Features
- Create/Edit Events
- Event Details Page
- Theme
- Venue
- Date
- Event status
- Assigned speakers
- Ticket statistics
- Media assets

### Example
TEDxYola 2026  
Theme: “Igniting Possibilities”

---

## 3. Speakers Module (Highest Priority)

Central archive for all TEDxYola speakers.

### Speaker Data
- Full name
- Photo
- Bio
- Profession
- Company/Organization
- Talk title
- Talk description
- TEDx year
- Social links
- Email/Phone
- Talk video URL
- Status (Invited, Confirmed, Completed)

### Features
- Speaker profile page
- Search/filter speakers
- Filter by year/category
- Speaker timeline/history
- Media uploads

---

## 4. Ticketing & Check-In

Manage attendees and event entry.

### Features
- Ticket list
- Ticket tiers
- QR code display
- Check-in interface
- Attendance status
- Search attendees
- Scan/confirm attendance

### Dashboard Metrics
- Tickets sold
- Checked-in attendees
- No-shows
- VIP attendance

---

## 5. Sponsors Module

Track sponsors and partnerships.

### Features
- Sponsor profiles
- Contact persons
- Sponsorship package
- Amount/value
- Deliverables
- Sponsorship history
- Contract/document uploads

---

## 6. Vendors Module

Store vendor/service provider records.

### Features
- Vendor profiles
- Services rendered
- Pricing
- Ratings/reviews
- Previous jobs
- Contact information

---

## 7. Media Library

Central storage for:
- Speaker photos
- Event videos
- Posters
- Press assets
- Reels
- Branding materials

### Organization
Assets grouped by:
- Year
- Event
- Category

---

# Design Direction

## Style
- Modern
- Minimal
- TED-inspired
- Professional
- Dark/light mode support

## UI Requirements
- Responsive dashboard
- Data tables
- Search/filter interfaces
- Sidebar navigation
- Analytics cards
- Modal forms
- Role-based navigation

---

# Required Pages

## Public/Frontend
- Login
- Forgot password

## Internal Dashboard
- Dashboard Home
- Events List
- Event Details
- Speakers List
- Speaker Profile
- Ticketing Dashboard
- Sponsors Page
- Vendors Page
- Media Library
- Settings/User Roles

---

# Demo Data Requirements

Use realistic TEDxYola-style mock data:
- Sample speakers
- Sample events
- Ticket records
- Sponsor logos
- Mock analytics
- QR code placeholders

---

# Tech Stack

## Frontend
- Next.js (App Router)
- Tailwind CSS
- shadcn/ui
- React Query or SWR
- Zustand or Context API

## Backend
- Laravel
- PostgreSQL

---

# Suggested Database Structure

## Tables
- events
- speakers
- talks
- attendees
- tickets
- sponsors
- vendors
- media_assets
- users

---

# Sample Relationships

## speakers
- id
- name
- bio
- email
- phone
- photo

## events
- id
- title
- theme
- year
- date
- venue

## talks
- id
- speaker_id
- event_id
- talk_title
- youtube_url
- description

---

# User Roles

Suggested permission roles:
- Super Admin
- Curator
- Event Coordinator
- Media Team
- Ticketing Team
- Sponsor Relations
- Volunteer

---

# System Goal

The platform should serve as:
- TEDxYola’s operational dashboard
- Historical archive
- Institutional memory system

The system should make it possible to:
- Search all speakers across years
- Track sponsor history
- Manage vendors
- Archive talks and media
- Track attendance
- Generate reports
- Manage event operations efficiently

---

# Suggested MVP Scope

## Phase 1
- Authentication
- Dashboard
- Events
- Speakers

## Phase 2
- Ticketing + QR check-in
- Sponsors
- Vendors

## Phase 3
- Media library
- Reports/analytics
- Public archive portal