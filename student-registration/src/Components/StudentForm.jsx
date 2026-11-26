
function StudentForm({ student, handleChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit}>

      <div className="section-heading">
        <span>01</span>
        <h2>Personal Information</h2>
      </div>

      <div className="field">
        <label>FULL NAME</label>
        <input
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Your full name"
          required
        />
      </div>

      <div className="field">
        <label>REGISTER NUMBER</label>
        <input
          name="regNo"
          value={student.regNo}
          onChange={handleChange}
          placeholder="Your register number"
          required
        />
      </div>

      <div className="field">
        <label>EMAIL ADDRESS</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="student@example.com"
          required
        />
      </div>

      <div className="field">
        <label>PHONE NUMBER</label>
        <input
          type="tel"
          name="phone"
          value={student.phone}
          onChange={handleChange}
          placeholder="10-digit mobile number"
          pattern="[0-9]{10}"
          maxLength="10"
          required
        />
      </div>

      <div className="section-heading second-heading">
        <span>02</span>
        <h2>Academic Information</h2>
      </div>

      <div className="field">
        <label>DEPARTMENT</label>
        <select
          name="department"
          value={student.department}
          onChange={handleChange}
          required
        >
          <option value="">Choose department</option>
          <option value="CSE">CSE</option>
          <option value="AI & DS">AI & DS</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
        </select>
      </div>

      <div className="field">
        <label>ACADEMIC YEAR</label>
        <select
          name="year"
          value={student.year}
          onChange={handleChange}
          required
        >
          <option value="">Choose year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>
      </div>

      <div className="field">
        <label>GENDER</label>
        <select
          name="gender"
          value={student.gender}
          onChange={handleChange}
          required
        >
          <option value="">Choose gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <button type="submit" className="submit-btn">
        Create Student Profile <span>↗</span>
      </button>

    </form>
  );
}

export default StudentForm;
