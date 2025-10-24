"use client";
import React from "react";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="mb-4">Welcome to the Dashboard!</h1>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5>Profile</h5>
            <p>View and edit your profile info.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5>Classes</h5>
            <p>Check your classes or courses.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5>Reports</h5>
            <p>View progress and reports.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
