import { createContext, useContext, useState } from "react";
import { initialAppointments, initialDoctors } from "../data/clinicData";

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [appointments, setAppointments] = useState(initialAppointments);

  function addAppointment(appointment) {
    setAppointments(current => [{ ...appointment, id: Date.now(), status: "Pending" }, ...current]);
  }
  function updateAppointment(id, updates) {
    setAppointments(current => current.map(item => item.id === id ? { ...item, ...updates } : item));
  }
  function deleteAppointment(id) {
    setAppointments(current => current.filter(item => item.id !== id));
  }
  function addDoctor(doctor) {
    setDoctors(current => [...current, { ...doctor, id: Date.now(), initials: doctor.name.split(" ").filter(Boolean).slice(-2).map(p => p[0]).join("").toUpperCase(), experience: doctor.experience || "New", availability: doctor.availability || "Contact clinic", color: "blue" }]);
  }
  function deleteDoctor(id) {
    setDoctors(current => current.filter(item => item.id !== id));
  }

  return (
    <AppDataContext.Provider value={{ doctors, appointments, addAppointment, updateAppointment, deleteAppointment, addDoctor, deleteDoctor }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const value = useContext(AppDataContext);
  if (!value) throw new Error("useAppData must be used inside AppDataProvider");
  return value;
}
