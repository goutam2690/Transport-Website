// Sample content. Replace with real company details before going live.
export const company = {
  phone: "+91 00000 00000",
  email: "info@swifthaul.example",
  hours: "Mon — Sat: 9AM — 6PM",
};

export const offices = [
  { city: "Delhi", address: "Your street address, New Delhi, India", phone: "+91 00000 00000", email: "delhi@swifthaul.example", position: [28.6139, 77.209] },
  { city: "Mumbai", address: "Your street address, Mumbai, India", phone: "+91 00000 00001", email: "mumbai@swifthaul.example", position: [19.076, 72.8777] },
  { city: "Chennai", address: "Your street address, Chennai, India", phone: "+91 00000 00002", email: "chennai@swifthaul.example", position: [13.0827, 80.2707] },
] satisfies { city: string; address: string; phone: string; email: string; position: [number, number] }[];
