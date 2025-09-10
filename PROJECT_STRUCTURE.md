# Project Structure

```
birds-swift-junk-removal/
├── README.md                    # Complete project documentation
├── SETUP.md                     # Quick setup guide for email/SMS
├── PROJECT_STRUCTURE.md         # This file
├── .gitignore                   # Git ignore patterns
├── requirements.txt             # Python dependencies
├── init_db.py                   # Database initialization script
├── .env.example                 # Environment variables template
│
├── src/                         # Backend Flask application
│   ├── main.py                  # Flask app entry point
│   ├── models/                  # Database models
│   │   ├── user.py              # User model and DB config
│   │   └── lead.py              # Lead model for form submissions
│   ├── routes/                  # API endpoints
│   │   ├── user.py              # User-related routes
│   │   └── leads.py             # Lead capture and notifications
│   ├── database/                # Database files (gitignored)
│   │   └── app.db               # SQLite database
│   └── static/                  # Frontend build files (auto-generated)
│
└── frontend/                    # React frontend application
    ├── package.json             # Node.js dependencies
    ├── vite.config.js           # Vite build configuration
    ├── index.html               # HTML template
    ├── src/
    │   ├── App.jsx              # Main React component
    │   ├── App.css              # Global styles
    │   └── components/          # React components
    │       ├── Header.jsx       # Navigation header
    │       ├── Hero.jsx         # Hero section
    │       ├── Services.jsx     # Services showcase
    │       ├── Pricing.jsx      # Pricing tiers
    │       ├── About.jsx        # About section
    │       ├── Quote.jsx        # Lead capture form
    │       └── Footer.jsx       # Footer with contact info
    └── dist/                    # Production build (gitignored)
```

## Key Files

### Backend
- **`src/main.py`** - Flask application entry point
- **`src/models/lead.py`** - Lead data model and database schema
- **`src/routes/leads.py`** - API endpoints for form submission and notifications
- **`init_db.py`** - Database initialization and table creation

### Frontend
- **`frontend/src/App.jsx`** - Main React application
- **`frontend/src/components/Quote.jsx`** - Lead capture form component
- **`frontend/src/App.css`** - Custom styling and brand colors

### Configuration
- **`.env.example`** - Template for environment variables
- **`requirements.txt`** - Python package dependencies
- **`frontend/package.json`** - Node.js package dependencies

## Development Workflow

1. **Backend Development**: Work in `src/` directory
2. **Frontend Development**: Work in `frontend/` directory
3. **Database Changes**: Update models and run `python init_db.py`
4. **Production Build**: Run `npm run build` in frontend, copy to `src/static/`
5. **Deployment**: Deploy entire project as Flask application

## Environment Setup

1. Copy `.env.example` to `.env`
2. Configure email and SMS credentials
3. Install Python dependencies: `pip install -r requirements.txt`
4. Install Node dependencies: `cd frontend && npm install`
5. Initialize database: `python init_db.py`
6. Build frontend: `cd frontend && npm run build`
7. Copy build to static: `cp -r frontend/dist/* src/static/`
