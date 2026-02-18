'use client';

import {
  GoogleMap,
  Marker,
  Polyline,
  useJsApiLoader,
} from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '220px',
  borderRadius: '20px',
};

interface Props {
  currentPosition: { lat: number; lng: number } | null;
  path: { lat: number; lng: number }[];
}

export default function LiveLocationMap({ currentPosition, path }: Props) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_KEY!,
  });

  if (!isLoaded) return <div className="py-10 text-center">Loading map…</div>;
  if (!currentPosition)
    return <div className="py-10 text-center">Waiting for GPS…</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={currentPosition}
      zoom={17}
    >
      <Marker position={currentPosition} />
      {path.length > 0 && (
        <Polyline
          path={path}
          options={{
            strokeColor: '#fc5200',
            strokeOpacity: 1,
            strokeWeight: 5,
          }}
        />
      )}
    </GoogleMap>
  );
}
