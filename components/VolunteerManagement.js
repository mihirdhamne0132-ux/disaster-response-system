import React from "react";

function VolunteerManagement() {

  const volunteers = [
    { name: "Amit Sharma", org: "NDRF", status: "Available" },
    { name: "Priya Patil", org: "Red Cross", status: "Busy" },
    { name: "Rahul Verma", org: "Civil Defense", status: "Available" },
    { name: "Sneha Kulkarni", org: "Local NGO", status: "Offline" },
    { name: "Imran Khan", org: "Youth Rescue Team", status: "Available" },
    { name: "Kavita Joshi", org: "Medical Volunteers", status: "Busy" }
  ];

  const statusColor = (status) => {
    switch (status) {
      case "Available":
        return "success";
      case "Busy":
        return "warning";
      default:
        return "secondary";
    }
  };

  // Popup message
  const handleAddVolunteer = () => {
    alert("This should always be added by admin");
  };

  return (
    <div className="card p-4 shadow">
      <h3 className="mb-3">Volunteer Management</h3>
      <p className="text-muted">Assign volunteers to disaster zones.</p>

      <div className="table-responsive">
        <table className="table table-bordered align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Organisation</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {volunteers.map((v, index) => (
              <tr key={index}>
                <td>{v.name}</td>
                <td>{v.org}</td>
                <td>
                  <span className={`badge bg-${statusColor(v.status)}`}>
                    {v.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        className="btn btn-success mt-3"
        onClick={handleAddVolunteer}
      >
        Add Volunteer
      </button>
    </div>
  );
}

export default VolunteerManagement;