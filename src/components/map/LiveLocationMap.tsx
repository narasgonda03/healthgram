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
