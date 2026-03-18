import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [dentists, setDentists] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    gender: "",
    appointmentDate: "",
    dentistName: ""
  });

  // Load dentists
  useEffect(() => {
    axios.get("http://localhost:5000/api/dentists")
      .then(res => setDentists(res.data));

    axios.get("http://localhost:5000/api/appointments")
      .then(res => setAppointments(res.data));
  }, []);

  // Book appointment
  const book = async () => {
    await axios.post("http://localhost:5000/api/appointments", form);
    alert("Booked!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Dentist App</h1>

      {/* Dentist List */}
      <h2>Dentists</h2>
      {dentists.map((d, i) => (
        <div key={i}>
          <b>{d.name}</b> - {d.clinicName}
          <button onClick={() => setForm({ ...form, dentistName: d.name })}>
            Select
          </button>
        </div>
      ))}

      {/* Booking Form */}
      <h2>Book Appointment</h2>
      <input placeholder="Name" onChange={e => setForm({...form, patientName: e.target.value})} />
      <input placeholder="Age" onChange={e => setForm({...form, age: e.target.value})} />
      <input placeholder="Gender" onChange={e => setForm({...form, gender: e.target.value})} />
      <input type="date" onChange={e => setForm({...form, appointmentDate: e.target.value})} />

      <button onClick={book}>Book</button>

      {/* Admin Panel */}
      <h2>Appointments</h2>
      {appointments.map((a, i) => (
        <div key={i}>
          {a.patientName} - {a.appointmentDate} - {a.dentistName}
        </div>
      ))}
    </div>
  );
}

export default App;