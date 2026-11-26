
function StudentDetails({ students }) {
  return (
    <div>
      <div className="records-heading">
        <div>
          <span className="eyebrow">DATABASE / RECORDS</span>
          <h2>Student Directory</h2>
        </div>

        <span className="record-count">
          {students.length} RECORDS
        </span>
      </div>

      {students.length === 0 ? (
        <div className="empty-records">
          No student records available yet.
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>REGISTER NO</th>
                <th>DEPARTMENT</th>
                <th>YEAR</th>
                <th>EMAIL</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s.regNo}>
                  <td>{s.name}</td>
                  <td>{s.regNo}</td>
                  <td>{s.department}</td>
                  <td>{s.year}</td>
                  <td>{s.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentDetails;
