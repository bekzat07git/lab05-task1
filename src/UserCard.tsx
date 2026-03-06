import React from 'react';
import type { User } from './types';

interface UserCardProps {
  user: User;
  isActive?: boolean;
  children: React.ReactNode;
}

export const UserCard = ({ user, isActive = true, children }: UserCardProps) => {
  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        opacity: isActive ? 1 : 0.5,
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      }}
    >
      <h2 style={{ margin: 0, marginBottom: 8 }}>{user.name}</h2>
      <p style={{ margin: 0, marginBottom: 8 }}>
        {user.email} | Age: {user.age}
      </p>
      <div>{children}</div>
    </div>
  );
};

