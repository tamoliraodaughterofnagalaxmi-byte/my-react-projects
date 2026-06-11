import React from 'react';

export default function ErrorDisplay({ message, onRetry }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh', fontFamily: 'sans-serif' }}>
      <div style={{ padding: '20px', border: '1px solid #dc3545', borderRadius: '8px', backgroundColor: '#f8d7da', color: '#721c24', textAlign: 'center', maxWidth: '400px' }}>
        <h3>⚠️ Error Loading Dashboard</h3>
        <p>{message}</p>
        {onRetry && (
          <button onClick={onRetry} style={{ marginTop: '10px', padding: '8px 16px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Retry
          </button>
        )}
      </div>
    </div>
  );
}