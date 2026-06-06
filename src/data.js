export const services = [
  { id: 'signature-cut', name: 'The Signature Cut', category: 'Cut', duration: 75, price: 145, description: 'A considered consultation, precision cut and polished finish tailored to your natural movement.' },
  { id: 'lived-in-color', name: 'Lived-In Colour', category: 'Colour', duration: 180, price: 295, description: 'Dimensional, low-maintenance colour with seamlessly blended luminosity.' },
  { id: 'gloss-ritual', name: 'Gloss & Ritual', category: 'Treatment', duration: 75, price: 125, description: 'Bespoke gloss, restorative mask and signature voluminous finish.' },
  { id: 'silk-press', name: 'Silk Press', category: 'Style', duration: 105, price: 165, description: 'A humidity-conscious smoothing ritual with weightless movement and luminous shine.' },
  { id: 'occasion', name: 'Occasion Styling', category: 'Style', duration: 90, price: 185, description: 'Editorial styling designed around your dress, mood and occasion.' },
  { id: 'transformation', name: 'The Transformation', category: 'Colour', duration: 300, price: 475, description: 'A complete creative reset combining cut, custom colour and intensive hair therapy.' },
]

export const stylists = [
  { name: 'Amélie Laurent', role: 'Founder & Creative Director', initials: 'AL' },
  { name: 'Sofia Mercer', role: 'Colour Director', initials: 'SM' },
  { name: 'Maya Clarke', role: 'Texture Specialist', initials: 'MC' },
]

export const seedBookings = [
  { id: 'ML-2401', date: '2026-06-08', time: '10:30', serviceId: 'lived-in-color', stylist: 'Sofia Mercer', name: 'Olivia Bennett', email: 'olivia@example.com', phone: '+1 212 555 0148', status: 'confirmed', notes: 'Soft brunette dimension.' },
  { id: 'ML-2402', date: '2026-06-08', time: '14:00', serviceId: 'signature-cut', stylist: 'Amélie Laurent', name: 'Camille Stone', email: 'camille@example.com', phone: '+1 917 555 0182', status: 'pending', notes: '' },
  { id: 'ML-2403', date: '2026-06-09', time: '11:30', serviceId: 'silk-press', stylist: 'Maya Clarke', name: 'Naomi Brooks', email: 'naomi@example.com', phone: '+1 646 555 0199', status: 'confirmed', notes: 'Sensitive scalp.' },
]

export const times = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']
