import React from 'react';
import type { Skill } from './types';

interface SkillListProps {
  skills: Skill[];
}

const getLevelColor = (level: Skill['level']): string => {
  if (level === 'Beginner') return '#4b5563';
  if (level === 'Intermediate') return '#2563eb';
  return '#16a34a';
};

export const SkillList = ({ skills }: SkillListProps) => {
  return (
    <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
      {skills.map((skill) => (
        <li
          key={skill.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 8,
          }}
        >
          <span>{skill.name}</span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 999,
              fontSize: 12,
              color: 'white',
              backgroundColor: getLevelColor(skill.level),
            }}
          >
            {skill.level}
          </span>
        </li>
      ))}
    </ul>
  );
};

