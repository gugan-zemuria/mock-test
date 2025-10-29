'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authAPI } from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import { showToast } from '../lib/toast';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import GoogleAuthButton from './GoogleAuthButton';
import PasswordResetForm from './PasswordResetForm';

interface AuthFormData {
  name?: string;
  email: string;
  password: string;
}

interface AuthFormProps {
  mode: 'login' | 'signup';
  onSuccess?: () => void;
}

export default function AuthForm({ mode, onSuccess }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPasswordReset, setShowPasswordReset] = useState(false);
  const { login } = useAuth();
  
  // All hooks must be called before any early returns
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormData>();

  // Early return after all hooks are called
  if (showPasswordReset) {
    return <PasswordResetForm onBack={() => setShowPasswordReset(false)} />;
  }

  const onSubmit = async (data: AuthFormData) => {
    setLoading(true);
    try {
      let response;
      if (mode === 'signup') {
        response = await authAPI.signup(data.name!, data.email, data.password);
      } else {
        response = await authAPI.login(data.email, data.password);
      }
      
      login(response.token, response.refreshToken, response.user);
      showToast.success(mode === 'signup' ? 'Account created successfully!' : 'Welcome back!');
      onSuccess?.();
    } catch (error: any) {
      console.error('Authentication error:', error);
      let message = 'Authentication failed';
      
      if (error.response?.data?.error) {
        message = error.response.data.error;
      } else if (error.response?.data?.details) {
        // Handle validation errors
        const details = error.response.data.details;
        if (Array.isArray(details) && details.length > 0) {
          message = details[0].message || details[0];
        }
      } else if (error.message) {
        message = error.message;
      } else if (error.code === 'NETWORK_ERROR' || !error.response) {
        message = 'Network error. Please check your connection and try again.';
      }
      
      showToast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="card" style={{ marginBottom: '0' }}>
        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: '700', 
          textAlign: 'center', 
          marginBottom: '24px',
          color: '#1f2937'
        }}>
          {mode === 'signup' ? 'Create Account' : 'Sign In'}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {mode === 'signup' && (
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '500', 
                color: '#374151', 
                marginBottom: '4px' 
              }}>
                Name
              </label>
              <div style={{ position: 'relative' }}>
                <User style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#9ca3af', 
                  width: '16px', 
                  height: '16px' 
                }} />
                <input
                  {...register('name', { 
                    required: 'Name is required',
                    minLength: { value: 3, message: 'Name must be at least 3 characters' }
                  })}
                  type="text"
                  className="input-field"
                  style={{ paddingLeft: '40px' }}
                  placeholder="Enter your name"
                />
              </div>
              {errors.name && (
                <p style={{ color: '#ef4444', fontSize: '14px', marginTop: '4px' }}>
                  {errors.name.message}
                </p>
              )}
            </div>
          )}
          
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#374151', 
              marginBottom: '4px' 
            }}>
              Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#9ca3af', 
                width: '16px', 
                height: '16px' 
              }} />
              <input
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                type="email"
                className="input-field"
                style={{ paddingLeft: '40px' }}
                placeholder="Enter your email"
              />
            </div>
            {errors.email && (
              <p style={{ color: '#ef4444', fontSize: '14px', marginTop: '4px' }}>
                {errors.email.message}
              </p>
            )}
          </div>
          
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#374151', 
              marginBottom: '4px' 
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#9ca3af', 
                width: '16px', 
                height: '16px' 
              }} />
              <input
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' }
                })}
                type={showPassword ? 'text' : 'password'}
                className="input-field"
                style={{ paddingLeft: '40px', paddingRight: '40px' }}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: 'absolute', 
                  right: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer', 
                  color: '#9ca3af' 
                }}
                onMouseOver={(e) => e.target.style.color = '#6b7280'}
                onMouseOut={(e) => e.target.style.color = '#9ca3af'}
              >
                {showPassword ? <EyeOff style={{ width: '16px', height: '16px' }} /> : <Eye style={{ width: '16px', height: '16px' }} />}
              </button>
            </div>
            {errors.password && (
              <p style={{ color: '#ef4444', fontSize: '14px', marginTop: '4px' }}>
                {errors.password.message}
              </p>
            )}
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            {loading ? 'Please wait...' : (mode === 'signup' ? 'Create Account' : 'Sign In')}
          </button>
        </form>

        {mode === 'login' && (
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <button
              onClick={() => setShowPasswordReset(true)}
              className="glass-button"
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Forgot your password?
            </button>
          </div>
        )}

        <div style={{ marginTop: '24px' }}>
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '0', 
              right: '0', 
              height: '1px', 
              background: '#d1d5db' 
            }}></div>
            <div style={{ 
              position: 'relative', 
              display: 'flex', 
              justifyContent: 'center', 
              fontSize: '14px' 
            }}>
              <span style={{ 
                padding: '0 8px', 
                background: 'rgba(255, 255, 255, 0.95)', 
                color: '#6b7280' 
              }}>
                Or continue with
              </span>
            </div>
          </div>

          <GoogleAuthButton />
        </div>
      </div>
    </div>
  );
}