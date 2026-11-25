// src/components/AppLink.jsx
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

export default function AppLink({ to, href, children, ...props }) {
  const target = to || href || '#';
  if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('mailto:') || target.startsWith('tel:')) {
    return (
      <a href={target} {...props}>
        {children}
      </a>
    );
  }
  return (
    <RouterLink to={target} {...props}>
      {children}
    </RouterLink>
  );
}
