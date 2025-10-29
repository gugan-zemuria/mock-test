'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import AuthForm from '../../components/AuthForm';
import ThemeToggle from '../../components/ThemeToggle';

export default function SignupPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [authMode] = useState<'login' | 'signup'>('signup');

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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center" style={{ padding: '20px' }}>
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Notes</h1>
            <p className="text-gray-600">Create your account to get started</p>
          </div>
          
          <AuthForm mode={authMode} />
          
          <div className="text-center mt-6">
            <a
              href="/login"
              className="text-blue-600 hover:text-blue-800 text-sm"
              style={{ textDecoration: 'none' }}
            >
              Already have an account? Sign in
            </a>
          </div>

          <div className="text-center mt-4">
            <a
              href="/"
              className="text-gray-500 hover:text-gray-700 text-sm"
              style={{ textDecoration: 'none' }}
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}