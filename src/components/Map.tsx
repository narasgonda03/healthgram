'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: typeof icon === 'string' ? icon : icon.src,
  shadowUrl: typeof iconShadow === 'string' ? iconShadow : iconShadow.src,
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function Map() {
  return (
    <MapContainer
      center={[20.93, 77.77]} // Example: Amravati area
      zoom={8}
      scrollWheelZoom={true}
      style={{ height: '100vh', width: '100%' }}
    >
      {/* Base Map Layer */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {/* Example Marker */}
      <Marker position={[20.93, 77.77]}>
        <Popup>Amravati 📍</Popup>
      </Marker>
    </MapContainer>
  );
}
