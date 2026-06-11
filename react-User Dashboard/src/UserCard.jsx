import React from 'react';

export default function UserCard({ user }) {
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <h3 style={{ fontSize: '20px', color: '#212529', marginBottom: '12px', fontWeight: '600' }}>
        {user.name}
      </h3>
      
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', color: '#495057', fontSize: '15px' }}>
        <span style={{ marginRight: '8px', fontSize: '16px' }}>✉️</span>
        <span><strong>Email:</strong> <span style={{ color: '#6c757d' }}>{user.email}</span></span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', color: '#495057', fontSize: '15px' }}>
        <span style={{ marginRight: '8px', fontSize: '16px' }}>🏢</span>
        <span><strong>Company:</strong> <span style={{ color: '#6c757d' }}>{user.company.name}</span></span>
      </div>
    </div>
  );
}


