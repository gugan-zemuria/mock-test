'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import AuthForm from '../../components/AuthForm';
import ThemeToggle from '../../components/ThemeToggle';

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Redirect to home if already authenticated
  useEffect(() => {
    if (!loading && user) {
      router.push('/');
    }
  }, [user, loading, router]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render if user is authenticated (will redirect)
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ 
      padding: '24px',
      backgroundColor: 'var(--bg-secondary)'
    }}>
      <div className="w-full max-w-lg">
        <div className="auth-container">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '32px' 
          }}>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <h1 style={{ 
                fontSize: '2.5rem', 
                fontWeight: '800', 
                color: 'var(--text-primary)',
                marginBottom: '8px'
              }}>
                My Notes
              </h1>
              <p style={{ 
                color: 'var(--text-secondary)', 
                fontSize: '16px'
              }}>
                {authMode === 'login' 
                  ? 'Welcome back! Sign in to access your notes' 
                  : 'Create your account to get started'
                }
              </p>
            </div>
            <ThemeToggle />
          </div>
          
          <AuthForm mode={authMode} />
          
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
              className="glass-button"
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer'
              }}
            >
              {authMode === 'login' 
                ? "Don't have an account? Sign up" 
                : 'Already have an account? Sign in'
              }
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <a
              href="/"
              className="glass-button"
              style={{ 
                textDecoration: 'none',
                display: 'inline-block'
              }}
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}