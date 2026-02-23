import React from "react";

function SOSButton() {
  const handleSOS = () => {
    alert("SOS Alert Sent to Authorities!");
  };

  return (
    <div className="text-center mb-4">
      <button className="btn btn-danger btn-lg pulse" onClick={handleSOS}>
        🚨 SEND SOS
      </button>
    </div>
  );
}

export default SOSButton;
