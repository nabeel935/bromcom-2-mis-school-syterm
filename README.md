# School Management System (SMS)

A comprehensive web application for managing student attendance, behavior tracking, and detention records in schools.

## Features

- **📊 Dashboard** - Overview of students, behavior events, and detentions at a glance
- **👥 Student Management** - Add, edit, and manage student records with year and class information
- **📋 Behaviour Tracking** - Record and monitor positive and negative behavior events
- **📢 PA System** - School-wide announcements and emergency lockdown procedures
- **🔔 Real-time Notifications** - Cross-tab synchronization and event broadcasting
- **💾 Local Data Persistence** - All data stored in browser localStorage

## Technology Stack

- **Frontend**: React 18
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Language**: TypeScript
- **Node.js**: 18+

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nabeel935/bromcom-2-mis-school-syterm.git
cd bromcom-2-mis-school-syterm
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
bromcom-2-mis-school-syterm/
├── app/
│   ├── lib/
│   │   ├── eventBus.ts          # Event system for cross-component communication
│   │   └── studentStore.ts      # Zustand store for student data
│   ├── behaviour/
│   │   └── page.tsx             # Behaviour tracking page
│   ├── students/
│   │   └── page.tsx             # Student management page
│   ├── pa/
│   │   └── page.tsx             # PA system page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with navigation
│   └── page.tsx                 # Dashboard page
├── public/
│   └── sounds/                  # Optional sound files
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── postcss.config.js            # PostCSS configuration
```

## Pages

### Dashboard (`/`)
- Displays key statistics (total students, behavior events, detentions)
- Shows latest announcements and urgent alerts
- Code Red lockdown indicator

### Students (`/students`)
- List all students with search functionality
- View student details (year, class, behavior count, detention count)
- Edit student names inline
- Responsive table view

### Behaviour (`/behaviour`)
- Track positive and negative behavior events
- Add new behavior records with modal form
- View complete behavior history with timestamps
- Filter by student

### PA System (`/pa`)
- Send school-wide announcements
- Set priority levels (Urgent, Normal, Low)
- Trigger emergency Code Red Lockdown
- View announcement history
- Cross-tab synchronization

## Data Management

The system uses browser localStorage for data persistence:
- `students` - Student records and associated data
- `pa_log` - Announcement history
- `pa_lockdown` - Current lockdown state

## Event System

The EventBus enables real-time communication between components:
- `pa:posted` - Fired when new announcements are posted
- `pa:lockdown` - Fired when lockdown is triggered

## Usage Examples

### Adding a Student
1. Navigate to Students page
2. Click search to view all students
3. Use the search functionality to find students

### Recording Behavior
1. Go to Behaviour page
2. Click "+ Add Behaviour"
3. Select student, type (positive/negative), and description
4. Click Save

### Sending Announcements
1. Navigate to PA System
2. Type your announcement in the text area
3. Select priority level
4. Click Send
5. View in announcement history

### Triggering Lockdown
1. On PA System page
2. Click "Trigger Lockdown" button
3. This will send emergency alert and attempt to play siren sound
4. Click "Clear Lockdown" to end

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Local Storage

The application requires browser localStorage to be enabled for full functionality. All student data, announcements, and lockdown status are stored locally.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is available for school management purposes.

## Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

**Version**: 1.0.0  
**Last Updated**: December 2025