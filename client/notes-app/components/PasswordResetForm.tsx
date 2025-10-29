'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { showToast } from '../lib/toast';
import { Mail, ArrowLeft, Key } from 'lucide-react';
import api from '../lib/api';

interface PasswordResetRequestData {
  email: string;
}

interface PasswordResetData {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

interface PasswordResetFormProps {
  onBack: () => void;
}

export default function PasswordResetForm({ onBack }: PasswordResetFormProps) {
  const [step, setStep] = useState<'request' | 'reset'>('request');
  const [loading, setLoading] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const {
    register: registerRequest,
    handleSubmit: handleSubmitRequest,
    formState: { errors: requestErrors },
  } = useForm<PasswordResetRequestData>();

  const {
    register: registerReset,
    handleSubmit: handleSubmitReset,
    formState: { errors: resetErrors },
    watch,
  } = useForm<PasswordResetData>();

  const newPassword = watch('newPassword');

  const onSubmitRequest = async (data: PasswordResetRequestData) => {
    setLoading(true);
    try {
      await api.post('/password-reset-request', { email: data.email });
      showToast.success('Password reset link sent to your email!');
      setStep('reset');
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to send reset email';
      showToast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmitReset = async (data: PasswordResetData) => {
    if (data.newPassword !== data.confirmPassword) {
      showToast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await api.post('/password-reset', {
        token: data.token,
        newPassword: data.newPassword,
      });
      showToast.success('Password reset successfully! You can now login.');
      onBack();
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to reset password';
      showToast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'request') {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-6">
            <button
              onClick={onBack}
              className="mr-3 text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold text-center flex-1">Reset Password</h2>
          </div>

          <p className="text-gray-600 text-center mb-6">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmitRequest(onSubmitRequest)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  {...registerRequest('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  type="email"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>
              {requestErrors.email && (
                <p className="text-red-500 text-sm mt-1">{requestErrors.email.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-6">
          <button
            onClick={() => setStep('request')}
            className="mr-3 text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-bold text-center flex-1">New Password</h2>
        </div>

        <p className="text-gray-600 text-center mb-6">
          Enter the reset token from your email and your new password.
        </p>

        <form onSubmit={handleSubmitReset(onSubmitReset)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reset Token
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                {...registerReset('token', { required: 'Reset token is required' })}
                type="text"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter reset token from email"
              />
            </div>
            {resetErrors.token && (
              <p className="text-red-500 text-sm mt-1">{resetErrors.token.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              {...registerReset('newPassword', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message: 'Password must contain uppercase, lowercase, and number'
                }
              })}
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter new password"
            />
            {resetErrors.newPassword && (
              <p className="text-red-500 text-sm mt-1">{resetErrors.newPassword.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              {...registerReset('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => value === newPassword || 'Passwords do not match'
              })}
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Confirm new password"
            />
            {resetErrors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{resetErrors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
}