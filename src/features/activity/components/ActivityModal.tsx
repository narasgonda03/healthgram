'use client';
import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  distance?: number;
  time?: number;
}

export default function ActivityModal({
  isOpen,
  onClose,
  distance,
  time,
}: Props) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: '30px',
          borderRadius: '10px',
          textAlign: 'center',
          width: '300px',
        }}
      >
        <h2>Activity Completed 🎉</h2>
        <p>Distance: {distance?.toFixed(2)} km</p>
        <p>Time: {time}s</p>

        <button
          onClick={onClose}
          style={{
            marginTop: 20,
            background: '#7c3aed',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '8px',
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
