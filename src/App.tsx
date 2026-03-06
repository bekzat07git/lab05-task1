import React from 'react';
import { UserCard } from './UserCard';
import { SkillList } from './SkillList';
import type { Skill, User } from './types';

const user: User = {
  name: 'Alice Johnson',
  email: 'alice@example.com',
  age: 27,
};

const skills: Skill[] = [
  { id: 1, name: 'JavaScript', level: 'Expert' },
  { id: 2, name: 'TypeScript', level: 'Intermediate' },
  { id: 3, name: 'React', level: 'Expert' },
  { id: 4, name: 'CSS', level: 'Intermediate' },
];

const App = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        background:
          'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(16,185,129,0.08))',
        padding: 32,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          maxWidth: 640,
          width: '100%',
          backgroundColor: 'white',
          borderRadius: 16,
          padding: 24,
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: 16 }}>User Profile</h1>

        <UserCard user={user} isActive>
          <p style={{ marginTop: 0 }}>
            <strong>Bio:</strong> Frontend developer, loves TypeScript and clean UI.
          </p>
          <h3 style={{ marginBottom: 8 }}>Skills</h3>
          <SkillList skills={skills} />
        </UserCard>

        <UserCard user={user} isActive={false}>
          <p style={{ marginTop: 0 }}>
            <strong>Status:</strong> Inactive account (example of isActive = false).
          </p>
        </UserCard>
      </div>
    </div>
  );
};

export default App;

