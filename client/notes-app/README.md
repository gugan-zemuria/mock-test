# Notes App

A modern, feature-rich notes application built with Next.js and React. This app provides comprehensive note management with advanced organization features.

## Features

### 🔐 Authentication
- User registration and login
- Email verification
- JWT-based authentication with refresh tokens
- Google OAuth integration (server-side configured)

### 📝 CRUD Operations
- **Create**: Add new notes with title and content
- **Read**: View all your notes in a clean, organized layout
- **Update**: Edit existing notes seamlessly
- **Delete**: Remove notes with confirmation

### 🏷️ Labeling and Categorization
- **Categories**: Organize notes into categories (Work, Personal, Ideas, etc.)
- **Labels**: Add multiple tags to notes for flexible organization
- **Smart Filtering**: Filter notes by category, labels, or search terms
- **Visual Indicators**: Color-coded labels and category badges

### 🔍 Advanced Search and Filtering
- **Full-text Search**: Search across note titles, content, and labels
- **Category Filter**: Filter by specific categories
- **Label Filter**: Filter by one or multiple labels
- **Combined Filters**: Use multiple filters simultaneously
- **Clear Filters**: Easy reset of all active filters

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Real-time Updates**: Instant feedback with toast notifications
- **Loading States**: Smooth loading indicators
- **Error Handling**: Graceful error handling with user-friendly messages
- **Confirmation Dialogs**: Safe deletion with confirmation prompts

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Running backend server (see server directory)

### Installation

1. Navigate to the client directory:
   ```bash
   cd client/notes-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   # Create .env.local file
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

## Usage

### Creating Notes
1. Click the "New Note" button in the header
2. Fill in the title and content
3. Optionally add a category and labels
4. Click "Create Note" to save

### Organizing Notes
- **Categories**: Use categories for broad organization (e.g., "Work", "Personal")
- **Labels**: Use labels for specific topics (e.g., "urgent", "meeting-notes", "ideas")
- **Search**: Use the search bar to find notes by content, title, or labels

### Managing Notes
- **Edit**: Click the edit icon on any note card
- **Delete**: Click the trash icon and confirm deletion
- **Filter**: Use the filter controls to find specific notes

## Technical Details

### Architecture
- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS with custom components
- **State Management**: React hooks (useState, useEffect)
- **HTTP Client**: Axios with interceptors for auth
- **Icons**: Lucide React
- **Forms**: React Hook Form with validation
- **Notifications**: React Hot Toast

### Data Structure
Notes are stored with the following structure:
```typescript
interface Note {
  id: number;
  title: string;
  content: string; // JSON containing { content, category, labels }
  created_at: string;
  updated_at: string;
}
```

### Authentication Flow
1. User registers/logs in
2. JWT tokens stored in localStorage
3. Automatic token refresh on expiry
4. Email verification required for full access

## Development

### Project Structure
```
client/notes-app/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── AuthForm.tsx       # Login/signup form
│   ├── Header.tsx         # App header
│   ├── NoteCard.tsx       # Individual note display
│   ├── NoteForm.tsx       # Note creation/editing form
│   └── SearchAndFilter.tsx # Search and filter controls
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts         # Authentication logic
│   └── useNotes.ts        # Notes management logic
└── lib/                   # Utility libraries
    ├── api.ts             # API client and types
    └── auth.ts            # Auth helper functions
```

### Key Components

#### useNotes Hook
Manages all note operations including:
- CRUD operations
- Search and filtering logic
- Label and category extraction
- State management

#### NoteForm Component
Handles note creation and editing with:
- Form validation
- Dynamic label management
- Category selection
- Rich text input

#### SearchAndFilter Component
Provides advanced filtering with:
- Real-time search
- Category dropdown
- Label toggle buttons
- Active filter display

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.