export const services = [
  { id: 1, icon: "Stethoscope", name: "General Consultation", description: "Professional primary care, routine checkups and medical advice.", duration: "30 min" },
  { id: 2, icon: "HeartPulse", name: "Cardiology", description: "Heart health assessments, diagnosis and ongoing care.", duration: "45 min" },
  { id: 3, icon: "Baby", name: "Pediatrics", description: "Compassionate healthcare for infants, children and adolescents.", duration: "30 min" },
  { id: 4, icon: "Smile", name: "Dental Care", description: "Preventive dental checkups, cleaning and oral health support.", duration: "40 min" },
  { id: 5, icon: "Eye", name: "Eye Care", description: "Vision screening and consultation for common eye conditions.", duration: "30 min" },
  { id: 6, icon: "Activity", name: "Laboratory", description: "Convenient diagnostic tests to support your care.", duration: "Varies" }
];

export const initialDoctors = [
  { id: 1, name: "Dr. Amie Jallow", specialty: "General Practitioner", experience: "8 years", availability: "Mon – Fri", color: "blue", initials: "AJ" },
  { id: 2, name: "Dr. Musa Touray", specialty: "Cardiologist", experience: "12 years", availability: "Tue – Sat", color: "purple", initials: "MT" },
  { id: 3, name: "Dr. Fatou Sowe", specialty: "Pediatrician", experience: "6 years", availability: "Mon – Thu", color: "green", initials: "FS" },
  { id: 4, name: "Dr. Lamin Bah", specialty: "Dental Surgeon", experience: "10 years", availability: "Mon – Fri", color: "orange", initials: "LB" }
];

export const initialAppointments = [
  { id: 1001, patient: "Awa Ceesay", email: "user@carepoint.test", doctor: "Dr. Amie Jallow", service: "General Consultation", date: "2026-12-28", time: "09:30", status: "Confirmed" },
  { id: 1002, patient: "Awa Ceesay", email: "user@carepoint.test", doctor: "Dr. Fatou Sowe", service: "Pediatrics", date: "2026-12-30", time: "11:00", status: "Pending" },
  { id: 1003, patient: "Musa Sanyang", email: "musa@example.com", doctor: "Dr. Musa Touray", service: "Cardiology", date: "2026-12-29", time: "10:00", status: "Pending" }
];
