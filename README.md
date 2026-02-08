# OMNIA Impact

<div align="center">

**A comprehensive volunteer management and family assistance platform for NGOs**

![Status](https://img.shields.io/badge/Status-Active-green)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-orange)

**#MaraTechEsprit2026**

</div>

## 📋 Table of Contents

- [About](#about)
- [Organization](#organization)
- [Team](#team)
- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)

## 🎯 About

OMNIA Impact is a digital solution designed to streamline volunteer management, family assistance tracking, and impact measurement for NGOs. The platform enables organizations to efficiently manage volunteer routes, track family visits, deliver aid packages, and leverage AI-powered insights to prioritize vulnerable families for assistance.

Built with accessibility as a core principle, OMNIA Impact supports multiple languages (Arabic, French, English) and includes comprehensive accessibility features including voice guidance, screen reading, and speech recognition capabilities.

## 🏢 Organization

This solution is developed for humanitarian organizations focused on family assistance and community care. It helps NGOs:

- **Track Family Needs**: Maintain comprehensive family profiles with health, employment, and housing status
- **Optimize Volunteer Routes**: Plan efficient delivery routes using real-time navigation
- **Manage Aid Distribution**: Organize and deliver tailored assistance packages
- **Monitor Impact**: Track visits, measure outcomes, and generate impact reports
- **AI-Powered Prioritization**: Use intelligent algorithms to identify families with the greatest need

## 👥 Team

| Name | Role | LinkedIn |
|------|------|----------|
| **Ahmed Braiek** | Lead Developer & Product Lead | [LinkedIn Profile](https://www.linkedin.com/in/ahmed-braiek-b36883296?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app) |
| **Eya Bk** | UX/Design & Product Strategy | [LinkedIn Profile](https://www.linkedin.com/in/bk-eya-419512399?utm_source=share_via&utm_content=profile&utm_medium=member_ios) |

## ✨ Key Features

### 📍 Family Management
- Complete family profile system with demographic and socioeconomic data
- Real-time location tracking with interactive maps
- Health condition and special needs monitoring
- Family timeline and visit history
- Status tracking (active, inactive, paused)

### 🚗 Smart Route Planning & Navigation
- Automated route optimization for volunteer deliveries
- Real-time GPS navigation with Google Maps integration
- Voice-guided directions for accessibility
- Manual and automatic routing modes
- Route status tracking and completion logging

### 📦 Aid & Pack Management
- Customizable assistance packages by category
- Inventory management with stock tracking
- Multiple category support (food, hygiene, medical, education, etc.)
- Package allocation and delivery logging

### 👤 Volunteer Management
- Volunteer registration and role assignment
- Performance tracking (visits completed, families aided, campaigns)
- Coordinator and volunteer roles with different permissions
- Volunteer availability and assignment management

### 🤖 AI-Powered Prioritization
- Intelligent family prioritization algorithm
- Multi-factor analysis considering:
  - Income level and employment status
  - Housing conditions and food security
  - Health and medical needs
  - Presence of elderly members and children
  - Domestic stability and urgent needs
- Confidence scoring and fairness assessment
- Human-in-the-loop decision override capability
- Detailed explanations for prioritization decisions

### 📊 Analytics & Reporting
- Comprehensive impact dashboard
- Visit and assistance tracking
- Alert system for urgent situations
- Audit logs for all activities
- Performance metrics and KPIs

### ♿ Accessibility Features
- Multi-language support (Arabic, French, English)
- Page reading with speech synthesis in multiple languages
- Voice input and dictation
- Adjustable font sizes (normal, large, extra-large)
- Screen reader compatibility
- High contrast mode support
- Keyboard navigation
- ARIA labels and semantic HTML

### 🔐 Security & Data Management
- Secure authentication and authorization
- Role-based access control
- Audit logging of all actions
- Data export and reporting
- JSON-based database with file persistence

## 🛠️ Technologies

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) - React full-stack framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) - High-quality React components
- **Charts**: [Recharts](https://recharts.org/) - Composable charting library

### Maps & Navigation
- **Google Maps API**: Real-time routing and navigation
- **Google Maps React Wrapper**: Official React binding for Google Maps
- **Leaflet**: Interactive map visualization

### Data & State Management
- **SWR**: Data fetching and caching library
- **React Hook Form**: Efficient form management
- **Zod**: TypeScript-first schema validation

### Accessibility & Internationalization
- **Web Speech API**: Voice input and synthesis
- **TTS Integration**: Text-to-speech in multiple languages
- **Custom Hooks**: Accessibility utilities (page reader, speech synthesis, recognition)

### Database
- **JSON Database**: File-based database with automatic persistence
- **API Routes**: Next.js API routes for CRUD operations

### Additional Libraries
- **date-fns**: Date manipulation
- **Lucide React**: Icon library
- **Sonner**: Toast notifications
- **Vaul**: Drawer component
- **clsx**: Class name utility

## 📦 Installation

### Prerequisites
- Node.js 18.x or later
- npm or yarn package manager
- Google Maps API key (for navigation features)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd omnia-impact
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables**
   ```bash
   # Create .env.local file
   cp .env.example .env.local
   ```

4. **Add your Google Maps API key**
   ```env
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Usage

### First-Time Setup

1. **Seed Database** (Optional)
   - Click the "Seed Database" button in settings to populate sample data
   - Or navigate to `/api/seed` endpoint

2. **Create Family Profiles**
   - Go to "Families" section
   - Click "Add Family" and fill in details
   - Include location, health conditions, and assistance needs

3. **Register Volunteers**
   - Navigate to "Volunteers"
   - Add new volunteers with roles and contact information

4. **Create Assistance Packages**
   - Go to "Packs Management"
   - Define package contents and categories
   - Link articles to packages

5. **Plan Routes**
   - Create routes for volunteer deliveries
   - Assign families to route stops
   - Use AI prioritization to optimize visiting order

6. **Execute & Track**
   - Start your route
   - Use voice guidance for navigation
   - Log visits and deliveries in real-time

### Key Workflows

**Route Planning**
- Family List → Create Route → Add Families → Generate Optimal Route → Start Navigation

**Family Visit**
- Check Dashboard → Select Family → Confirm Visit → Fill Details → Log Completion

**AI Prioritization**
- Family Profiles → AI Priority Analysis → Review Scores → Override if Needed → Plan Visits

**Accessibility**
- Click the Globe icon (top-right) → Adjust Font Size → Enable Page Reading → Select Language

## 📂 Project Structure

```
omnia-impact/
├── app/
│   ├── api/                    # API routes for data operations
│   │   ├── families/
│   │   ├── visits/
│   │   ├── routes/
│   │   ├── articles/
│   │   ├── packs/
│   │   ├── volunteers/
│   │   └── alerts/
│   ├── context.tsx             # App-wide context provider
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
│
├── components/
│   ├── accessible/             # Accessibility components
│   │   ├── accessibility-panel.tsx
│   │   ├── global-accessibility-panel.tsx
│   │   └── ...
│   ├── navigation/             # Map & route navigation
│   │   ├── google-maps-driving.tsx
│   │   ├── route-planner.tsx
│   │   └── ...
│   ├── screens/                # Main application screens
│   │   ├── family-list-screen.tsx
│   │   ├── driving-screen.tsx
│   │   ├── hero-dashboard-screen.tsx
│   │   └── ...
│   ├── ui/                     # Reusable UI components
│   └── ...
│
├── hooks/
│   ├── use-data.ts             # Data fetching hooks
│   ├── use-families.ts         # Family management
│   ├── use-accessibility.ts    # Accessibility features
│   ├── use-speech-recognition.ts
│   ├── use-page-reader.ts
│   └── ...
│
├── lib/
│   ├── db.ts                   # Database operations
│   ├── types.ts                # TypeScript interfaces
│   ├── api-client.ts           # API client utilities
│   ├── seed-data.ts            # Sample data
│   ├── ai/
│   │   └── prioritization.ts   # AI prioritization logic
│   └── utils/
│       ├── geo-utils.ts        # Geographic utilities
│       ├── ai-score.ts         # Scoring utilities
│       └── ...
│
├── data/
│   ├── db.json                 # Local database file
│   └── mockFamilies.ts         # Sample data
│
├── public/                     # Static assets
├── styles/                     # Stylesheets
├── next.config.mjs             # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards
- Use TypeScript for type safety
- Follow existing code style and patterns
- Add accessibility attributes to new components
- Test features with screen readers and keyboard navigation
- Include comments for complex logic

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OMNIA Impact is built with ❤️ for organizations serving vulnerable families
- Built during the #MaraTechEsprit2026 hackathon
- Special thanks to all volunteers making a difference in their communities

## 📞 Support

For questions, issues, or feature requests, please reach out to the team:

- **Ahmed Braiek** - Lead Developer
- **Eya Bk** - Design & Strategy

---

**Made with 💙 for humanitarian impact**

**#MaraTechEsprit2026**
