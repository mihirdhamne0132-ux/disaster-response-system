import React from "react";

function AlertsAutomation() {
  const sendAlert = () => {
    alert("SMS/WhatsApp Alert Triggered!");
  };

  return (
    <div className="card p-4">
      <h3>SMS/WhatsApp Automation</h3>
      <button className="btn btn-dark" onClick={sendAlert}>
        Send Alerts
      </button>
    </div>
  );
}

export default AlertsAutomation;
