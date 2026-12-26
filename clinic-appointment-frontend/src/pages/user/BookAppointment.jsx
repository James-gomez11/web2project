import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarPlus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAppData } from "../../context/AppDataContext";
import { services } from "../../data/clinicData";

export default function BookAppointment() {
  const { user } = useAuth();
  const { doctors, addAppointment } = useAppData();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    doctor: "",
    service: services[0].name,
    date: "",
    time: "",
    reason: "",
  });
  const [message, setMessage] = useState("");
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    try {
      await addAppointment(form);
      setMessage(
        "Appointment request submitted. You can follow its status in My Appointments."
      );
      setTimeout(() => navigate("/my-appointments"), 900);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="page-content narrow-content">
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">MAKE A BOOKING</span>
          <h1>Book an appointment</h1>
          <p>Choose a service, doctor and suitable time.</p>
        </div>
      </div>
      <form className="form-card appointment-form" onSubmit={submit}>
        {message && (
          <div
            className={
              message.includes("submitted") ? "alert success" : "alert error"
            }
          >
            {message}
          </div>
        )}
        <div className="form-two">
          <label>
            Medical service
            <select
              name="service"
              value={form.service}
              onChange={change}
            >
              {services.map((s) => (
                <option key={s.id}>{s.name}</option>
              ))}
            </select>
          </label>
          <label>
            Choose doctor
            <select
              name="doctor"
              required
              value={form.doctor}
              onChange={change}
            >
              <option value="">Select a doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Preferred date
            <input
              type="date"
              name="date"
              min={new Date().toISOString().slice(0, 10)}
              required
              value={form.date}
              onChange={change}
            />
          </label>
          <label>
            Preferred time
            <select
              name="time"
              required
              value={form.time}
              onChange={change}
            >
              <option value="">Select a time</option>
              {["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00"].map(
                (t) => (
                  <option key={t}>{t}</option>
                )
              )}
            </select>
          </label>
        </div>
        <label>
          Reason for visit (optional)
          <textarea
            rows="4"
            name="reason"
            value={form.reason}
            onChange={change}
            placeholder="Briefly tell us what you need help with..."
          />
        </label>
        <div className="form-note">
          Your request will be marked as pending until the clinic administrator
          confirms it.
        </div>
        <button className="button button-primary">
          <CalendarPlus size={17} /> Submit appointment request
        </button>
      </form>
    </div>
  );
}
