import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useAuth } from "./AuthContext";

const AppDataContext = createContext(null);

function mapDoctor(doctor) {
  return {
    ...doctor,
    id: doctor._id || doctor.id,
    initials: doctor.name.split(" ").filter(Boolean).slice(-2).map(part => part[0]).join("").toUpperCase(),
    color: "blue"
  };
}

function mapAppointment(appointment) {
  return {
    ...appointment,
    id: appointment._id || appointment.id,
    patient: appointment.patient?.name || "",
    email: appointment.patient?.email || "",
    doctor: appointment.doctor?.name || "",
  };
}

export function AppDataProvider({ children }) {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    apiRequest("/doctors")
      .then(data => setDoctors((data.doctors || []).map(mapDoctor)))
      .catch(() => setDoctors([]));
  }, []);

  useEffect(() => {
    if (!user) {
      setAppointments([]);
      return;
    }
    apiRequest("/appointments")
      .then(data => setAppointments((data.appointments || []).map(mapAppointment)))
      .catch(() => setAppointments([]));
  }, [user]);

  async function refreshAppointments() {
    const data = await apiRequest("/appointments");
    setAppointments((data.appointments || []).map(mapAppointment));
  }

  async function addAppointment(appointment) {
    await apiRequest("/appointments", {
      method: "POST",
      body: JSON.stringify(appointment)
    });
    await refreshAppointments();
  }

  async function updateAppointment(id, updates) {
    if (updates.status === "Cancelled") {
      await apiRequest(`/appointments/${id}/cancel`, { method: "PATCH", body: JSON.stringify({}) });
    } else {
      await apiRequest(`/appointments/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify(updates)
      });
    }
    await refreshAppointments();
  }

  async function deleteAppointment(id) {
    await apiRequest(`/appointments/${id}`, { method: "DELETE" });
    setAppointments(current => current.filter(item => item.id !== id));
  }

  async function addDoctor(doctor) {
    const data = await apiRequest("/doctors", {
      method: "POST",
      body: JSON.stringify(doctor)
    });
    setDoctors(current => [...current, mapDoctor(data.doctor)]);
  }

  async function deleteDoctor(id) {
    await apiRequest(`/doctors/${id}`, { method: "DELETE" });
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
