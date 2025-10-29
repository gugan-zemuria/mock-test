'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNotes } from '../hooks/useNotes';
import AuthForm from '../components/AuthForm';
import Header from '../components/Header';
import SearchAndFilter from '../components/SearchAndFilter';
import NoteCard from '../components/NoteCard';
import NoteForm from '../components/NoteForm';
import { Note } from '../lib/api';
import { FileText, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const { user, loading: authLoading } = useAuth();
  
  const {
    notes,
    loading: notesLoading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedLabels,
    setSelectedLabels,
    categories,
    allLabels,
    createNote,
    updateNote,
    deleteNote,
    parseNoteContent,
    refreshNotes,
  } = useNotes();

  const [showNoteForm, setShowNoteForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [notesLoaded, setNotesLoaded] = useState(false);

  // Load notes only once when user is authenticated
  useEffect(() => {
    if (user && !authLoading && !notesLoaded) {
      refreshNotes().then(() => {
        setNotesLoaded(true);
      });
    } else if (!user && !authLoading) {
      // Reset notes loaded state when user logs out
      setNotesLoaded(false);
    }
  }, [user, authLoading, notesLoaded]);

  // Show loading screen while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show welcome page with login button if not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">My Notes</h1>
            <p className="text-xl text-gray-600 mb-8">
              Organize your thoughts, boost your productivity
            </p>
            <p className="text-gray-500 mb-12">
              A simple and powerful notes application with labeling and categorization
            </p>
            
            <div className="space-y-4 max-w-sm mx-auto">
              <a
                href="/login"
                className="btn-primary w-full block text-center"
                style={{ textDecoration: 'none', display: 'block', padding: '12px 24px' }}
              >
                Sign In to Your Account
              </a>
              
              <a
                href="/signup"
                className="btn-secondary w-full block text-center"
                style={{ textDecoration: 'none', display: 'block', padding: '12px 24px' }}
              >
                Create New Account
              </a>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Note Taking</h3>
                <p className="text-gray-600">Create and organize your notes with a simple, intuitive interface</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Organization</h3>
                <p className="text-gray-600">Use categories and labels to keep your notes organized and searchable</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure & Private</h3>
                <p className="text-gray-600">Your notes are securely stored and only accessible to you</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Check if email is verified
  if (!user.email_verified) {
    const handleResendVerification = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resend-verification`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json',
          },
        });
        const data = await response.json();
        if (response.ok) {
          if (data.developmentMode) {
            alert('Development mode: Check server console for verification link');
          } else if (data.emailError) {
            alert('Account created but email could not be sent. Please contact support.');
          } else {
            alert('Verification email sent! Please check your inbox.');
          }
        } else {
          alert(data.error || 'Failed to send verification email');
        }
      } catch (error) {
        alert('Failed to send verification email');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-md p-6 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Email Verification Required
          </h2>
          <p className="text-gray-600 mb-4">
            Please check your email and click the verification link to access your notes.
          </p>
          <button
            onClick={handleResendVerification}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          >
            Resend Verification Email
          </button>
          <p className="text-sm text-gray-500">
            Didn't receive the email? Check your spam folder.
          </p>
        </div>
      </div>
    );
  }

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowNoteForm(true);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setShowNoteForm(true);
  };

  const handleDeleteNote = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id);
    }
  };

  const handleFormSubmit = async (
    title: string, 
    content: string, 
    category?: string, 
    labels?: string[]
  ) => {
    if (editingNote) {
      await updateNote(editingNote.id, title, content, category, labels);
    } else {
      await createNote(title, content, category, labels);
    }
  };

  const handleFormCancel = () => {
    setShowNoteForm(false);
    setEditingNote(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCreateNote={handleCreateNote} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedLabels={selectedLabels}
          onLabelsChange={setSelectedLabels}
          categories={categories}
          allLabels={allLabels}
        />

        {notesLoading ? (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div className="animate-spin" style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '2px solid rgba(102, 126, 234, 0.3)',
              borderTop: '2px solid #667eea',
              margin: '0 auto 16px auto'
            }}></div>
            <p style={{ color: '#6b7280' }}>Loading your notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || selectedCategory || selectedLabels.length > 0
                ? 'No notes match your filters'
                : 'No notes yet'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || selectedCategory || selectedLabels.length > 0
                ? 'Try adjusting your search or filters to find notes.'
                : 'Create your first note to get started organizing your thoughts.'
              }
            </p>
            {!searchTerm && !selectedCategory && selectedLabels.length === 0 && (
              <button
                onClick={handleCreateNote}
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Create Your First Note
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={handleDeleteNote}
                parseContent={parseNoteContent}
              />
            ))}
          </div>
        )}
      </main>

      {showNoteForm && (
        <NoteForm
          note={editingNote}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          parseContent={parseNoteContent}
        />
      )}
    </div>
  );
}