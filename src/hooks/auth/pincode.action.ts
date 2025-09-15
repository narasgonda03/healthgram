// import { useEffect } from 'react';
// import { useLocalStorage } from 'usehooks-ts';

// export const usePincode = () => {
//   const [pincode, setPincode, removePincode] = useLocalStorage<string | null>(
//     'pincode',
//     null
//   );

//   useEffect(() => {
//     if (!navigator.geolocation) {
//       console.log();
//       ('Geolocation is not supported by this browser.');
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         console.log(position);

//         const { latitude, longitude } = position.coords;
//         console.log(latitude, longitude);

//         try {
//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//           );
//           const data = await response.json();
//           console.log(data);

//           setPincode(data.address.postcode || 'Not found');
//         } catch (err) {
//           console.log('Error fetching pincode');
//         }
//       },
//       (err) => console.log('error', err),
//       {
//         enableHighAccuracy: true, // Enables GPS if available
//         timeout: 15000, // Waits up to 15 sec before failing
//         maximumAge: 0, // Always get fresh location data
//       }
//     );
//   }, []);

//   return { pincode };
// };
