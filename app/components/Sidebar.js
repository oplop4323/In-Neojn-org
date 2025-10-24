"use client";
import React from "react";
import { FaTachometerAlt, FaUsers, FaBook, FaFileInvoiceDollar } from "react-icons/fa";

const Sidebar = ({ role, onLogout }) => {
  const menu = {
    admin: [
      { name: "Dashboard", icon: <FaTachometerAlt /> },
      { name: "Manage Users", icon: <FaUsers /> },
      { name: "Reports", icon: <FaBook /> },
    ],
    teacher: [
      { name: "Dashboard", icon: <FaTachometerAlt /> },
      { name: "My Classes", icon: <FaBook /> },
      { name: "Attendance", icon: <FaUsers /> },
    ],
    student: [
      { name: "Dashboard", icon: <FaTachometerAlt /> },
      { name: "My Courses", icon: <FaBook /> },
      { name: "Assignments", icon: <FaFileInvoiceDollar /> },
    ],
    parent: [
      { name: "Dashboard", icon: <FaTachometerAlt /> },
      { name: "Child Progress", icon: <FaBook /> },
      { name: "Fees", icon: <FaFileInvoiceDollar /> },
    ],
  };

  return (
    <div className="bg-dark text-white vh-100 p-3 d-flex flex-column" style={{ width: "260px" }}>
      <h4 className="mb-4 text-center text-uppercase">{role} Panel</h4>
      <ul className="nav flex-column">
        {menu[role]?.map((item, idx) => (
          <li key={idx} className="nav-item mb-2">
            <a href="#" className="nav-link text-white d-flex align-items-center px-3 py-2 rounded hover-bg-light">
              <span className="me-2">{item.icon}</span> {item.name}
            </a>
          </li>
        ))}
      </ul>
      <button className="btn btn-danger mt-auto" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
