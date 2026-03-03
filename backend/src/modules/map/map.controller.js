export function getCampusPins(_req, res) {
  res.json([
    { id: 1, name: 'Hangar A', lat: 14.9985, lng: 120.5462, type: 'hangar' },
    { id: 2, name: 'Simulation Lab', lat: 14.9989, lng: 120.5467, type: 'simulation' },
    { id: 3, name: 'Control Tower Training Room', lat: 14.9993, lng: 120.5472, type: 'training' },
    { id: 4, name: 'Admin Office', lat: 14.9981, lng: 120.5459, type: 'office' },
    { id: 5, name: 'Library', lat: 14.9978, lng: 120.5455, type: 'library' }
  ]);
}
