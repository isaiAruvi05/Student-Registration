
import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    regNo: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    gender: ""
  });

  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setStudent((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (students.some((s) => s.regNo === student.regNo)) {
      alert("Register number already exists!");
      return;
    }

    setStudents((prev) => [...prev, student]);

    setStudent({
      name: "",
      regNo: "",
      email: "",
      phone: "",
      department: "",
      year: "",
      gender: ""
    });

    alert("Registration successful!");
  };

  return (
    <div className="studio">

      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">S.</span>
          <span>STUDENT STUDIO</span>
        </div>

        <span className="nav-text">ADMISSIONS / 2026</span>
      </nav>

      <section className="intro">
        <span className="eyebrow">STUDENT ENROLLMENT PORTAL</span>
        <h1>Every student.<br />
          <span>One new beginning.</span>
        </h1>
        <p>Enter your information to create your student profile.</p>
      </section>

      <section className="workspace">

        <div className="form-panel">
          <StudentForm
            student={student}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
          />
        </div>

        <aside className="preview-panel">
          <div className="preview-title">
            <span>LIVE PREVIEW</span>
            <span className="live-dot">● LIVE</span>
          </div>

          <div className="id-card">
            <div className="id-top">
              <span>STUDENT ID</span>
              <span>2026 / 01</span>
            </div>

            <div className="id-avatar">
              {student.name
                ? student.name.charAt(0).toUpperCase()
                : "S"}
            </div>

            <h2>{student.name || "Student Name"}</h2>

            <p className="id-reg">
              {student.regNo || "REGISTRATION NUMBER"}
            </p>

            <div className="id-divider"></div>

            <div className="id-info">
              <div>
                <span>DEPARTMENT</span>
                <strong>{student.department || "—"}</strong>
              </div>

              <div>
                <span>ACADEMIC YEAR</span>
                <strong>{student.year || "—"}</strong>
              </div>

              <div>
                <span>EMAIL</span>
                <strong>{student.email || "—"}</strong>
              </div>

              <div>
                <span>PHONE</span>
                <strong>{student.phone || "—"}</strong>
              </div>

              <div>
                <span>GENDER</span>
                <strong>{student.gender || "—"}</strong>
              </div>
            </div>

            <div className="id-footer">
              <span>STUDENT PROFILE</span>
              <span>✳</span>
            </div>
          </div>

          <div className="preview-note">
            Your student profile preview updates as you type.
          </div>

          <div className="total-box">
            <div>
              <span>REGISTERED STUDENTS</span>
              <h2>{students.length.toString().padStart(2, "0")}</h2>
            </div>
            <span className="total-symbol">↗</span>
          </div>
        </aside>

      </section>

      <section className="records">
        <StudentDetails students={students} />
      </section>

      <footer>
        STUDENT STUDIO <span>•</span> REGISTRATION PORTAL
      </footer>

    </div>
  );
}

export default App;
