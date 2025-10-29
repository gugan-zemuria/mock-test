'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../../../hooks/useAuth';
import { showToast } from '../../../../lib/toast';

export default function GoogleCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const refreshToken = searchParams.get('refreshToken');
    const error = searchParams.get('error');

    if (error) {
      showToast.error('Google authentication failed');
      router.push('/');
      return;
    }

    if (token && refreshToken) {
      // Fetch user profile from the API to get complete user data
      try {
        // Store tokens temporarily
        localStorage.setItem('token', token);
        localStorage.setItem('refreshToken', refreshToken);
        
        // Fetch user profile
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        .then(response => response.json())
        .then(data => {
          if (data.user) {
            login(token, refreshToken, data.user);
            router.push('/');
          } else {
            throw new Error('Invalid user data');
          }
        })
        .catch(error => {
          console.error('Failed to fetch user profile:', error);
          // Fallback: decode basic info from token
          const payload = JSON.parse(atob(token.split('.')[1]));
          const user = {
            id: payload.id,
            email: payload.email,
            name: payload.email.split('@')[0], // Use email prefix as fallback name
            email_verified: payload.email_verified || true
          };
          login(token, refreshToken, user);
          router.push('/');
        });
        
        // Show success toast only once, outside the promise chain
        showToast.success('Successfully signed in with Google!');
      } catch (error) {
        console.error('Failed to process Google auth:', error);
        showToast.error('Authentication processing failed');
        router.push('/');
      }
    } else {
      showToast.error('Invalid authentication response');
      router.push('/');
    }
  }, [searchParams, login, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Processing Google authentication...</p>
      </div>
    </div>
  );
}