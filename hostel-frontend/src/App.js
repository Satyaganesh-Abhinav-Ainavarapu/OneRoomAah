import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [regNo, setRegNo] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  const [students, setStudents] = useState([]);

  const registerStudent = async () => {

    const res = await fetch("http://127.0.0.1:8000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        reg_no: regNo,
        name: name,
        department: department,
        year: parseInt(year)
      })
    });

    await res.json();
    alert("Student Registered");

    loadStudents();
  };

  const loadStudents = () => {

    fetch("http://127.0.0.1:8000/students")
      .then(res => res.json())
      .then(data => setStudents(data));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div className="page">

      <nav className="navbar">
        <h2>🏠 WantRoomAah</h2>
        <div className="nav-links">
          <span>Home</span>
          <span>Find Roommates</span>
          <span>Rooms</span>
        </div>
      </nav>

      <div className="main">

        <div className="register-card">

          <h2>Create Account</h2>

          <input
            placeholder="Registration Number"
            onChange={(e)=>setRegNo(e.target.value)}
          />

          <input
            placeholder="Name"
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            placeholder="Department"
            onChange={(e)=>setDepartment(e.target.value)}
          />

          <input
            placeholder="Year"
            onChange={(e)=>setYear(e.target.value)}
          />

          <button onClick={registerStudent}>
            Register
          </button>

        </div>

        <div className="table-card">

          <h2>Students Looking for Roommates</h2>

          <table>

            <thead>
              <tr>
                <th>Reg No</th>
                <th>Name</th>
                <th>Department</th>
                <th>Year</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {students.map((s) => (
                <tr key={s.reg_no}>
                  <td>{s.reg_no}</td>
                  <td>{s.name}</td>
                  <td>{s.department}</td>
                  <td>{s.year}</td>
                  <td>
                    <button className="small-btn">
                      Request
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default App;