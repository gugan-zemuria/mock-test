'use client';

import { User, LogOut, Plus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import ConnectionStatus from './ConnectionStatus';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  onCreateNote: () => void;
}

export default function Header({ onCreateNote }: HeaderProps) {
  const { user, logout } = useAuth();

  return (
    <header style={{
      backgroundColor: 'var(--bg-primary)',
      boxShadow: 'var(--shadow-md)',
      borderBottom: '1px solid var(--border-color)',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ 
        maxWidth: '80rem', 
        margin: '0 auto', 
        padding: '0 24px' 
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          height: '80px' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <h1 style={{ 
              fontSize: '1.75rem', 
              fontWeight: '800',
              margin: '0',
              color: 'var(--text-primary)'
            }}>
              My Notes
            </h1>
            <ConnectionStatus />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <ThemeToggle />
            
            <button
              onClick={onCreateNote}
              className="btn-primary"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px',
                fontSize: '15px'
              }}
            >
              <Plus style={{ width: '18px', height: '18px' }} />
              New Note
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-tertiary)',
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)'
              }}>
                <User style={{ width: '18px', height: '18px', marginRight: '10px' }} />
                <span style={{ fontSize: '15px', fontWeight: '600' }}>{user?.name}</span>
              </div>
              
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to sign out?')) {
                    logout();
                  }
                }}
                className="glass-button"
                style={{ 
                  padding: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                title="Sign out"
              >
                <LogOut style={{ width: '18px', height: '18px' }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}