// 'use client';
// import { useEffect, useState } from 'react';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import Header from '../healthgram/header';

// const LiveLocationMap = () => {
//   const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
//     null
//   );
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!navigator.geolocation) {
//       setError('Geolocation is not supported by your browser.');
//       return;
//     }

//     const watchId = navigator.geolocation.watchPosition(
//       (pos) => {
//         console.log('✅ Updated Location:', pos.coords);
//         setLocation({
//           lat: pos.coords.latitude,
//           lng: pos.coords.longitude,
//         });
//         setError(null);
//       },
//       (err) => {
//         console.error('❌ Geolocation error:', err);
//         setError(err.message);
//       },
//       {
//         enableHighAccuracy: true, // asks for GPS instead of IP
//         timeout: 10000,
//         maximumAge: 0,
//       }
//     );

//     return () => navigator.geolocation.clearWatch(watchId);
//   }, []);

//   if (error) return <p>⚠️ Error: {error}</p>;
//   if (!location) return <p>Fetching your location...</p>;

//   return (
//     <div>
//       <div className="w-full pb-4 lg:sticky">
//         <Header />
//       </div>
//       <MapContainer
//         center={[location.lat, location.lng]}
//         zoom={15}
//         style={{ height: '500px', width: '100%' }}
//       >
//         <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//         <Marker position={[location.lat, location.lng]}>
//           <Popup>You are here 📍</Popup>
//         </Marker>
//       </MapContainer>
//     </div>
//   );
// };

// export default LiveLocationMap;
'use client';

import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

export default function Map() {
  const containerStyle = {
    width: '100%',
    height: '400px',
  };

  const center = {
    lat: 18.5204, // Pune
    lng: 73.8567,
  };

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={12}>
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
}
navigator.geolocation.getCurrentPosition((position) => {
  console.log('Latitude:', position.coords.latitude);
  console.log('Longitude:', position.coords.longitude);
});
