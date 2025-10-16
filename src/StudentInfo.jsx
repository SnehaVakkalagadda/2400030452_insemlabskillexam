import React, { useState, useEffect } from "react";
import "./Styling.css"; 
const StudentInfo = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const student = {
    name: "Sneha",
    rollNo: "2400030452",
    course: "Front End Development Frameworks",
    year: "2nd Year",
    email: "2400030452@kluniversity.in",
  };
  return (
    <div className={`student-container ${isMobile ? "mobile" : "desktop"}`}>
      <div className="info-box">
        <p>
          <span className="label">Name:</span> {student.name}
        </p>
        <p>
          <span className="label">Roll No:</span> {student.rollNo}
        </p>
      </div>
      <div className="info-box">
        <p>
          <span className="label">Course:</span> {student.course}
        </p>
        <p>
          <span className="label">Year:</span> {student.year}
        </p>
        <p>
          <span className="label">Email:</span> {student.email}
        </p>
      </div>
    </div>
  );
};
export default StudentInfo;