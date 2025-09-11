'use client';

import { useState, useEffect } from 'react';

export default function LocationTest() {
  const [position, setPosition] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition(pos.coords);
      },
      (err) => {
        setError(err.message);
      },
      { enableHighAccuracy: true }
    );
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!position) {
    return <div>Loading location…</div>;
  }

  return (
    <div>
      <h2>Your Location:</h2>
      <p>Latitude: {position.latitude}</p>
      <p>Longitude: {position.longitude}</p>
    </div>
  );
}
