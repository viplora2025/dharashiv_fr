import React from "react";
import { Link } from "react-router-dom";

interface User {
  name: string;
}

interface Complaint {
  _id: string;
  complaintId: string;
  subject: string;
  status: string;
  filedBy?: User;
}

interface Props {
  complaint: Complaint;
}

const ComplaintCard: React.FC<Props> = ({ complaint }) => {
  return (
    <div
      style={{
        border: "1px solid #888",
        borderRadius: 6,
        padding: 10,
        margin: 5,
        backgroundColor: "#fff",
      }}
    >
      <h5>{complaint.subject}</h5>
      <p>ID: {complaint.complaintId}</p>
      <p>Status: {complaint.status}</p>
      <p>Filed By: {complaint.filedBy?.name || "N/A"}</p>
      <Link to={`/complaint/${complaint._id}`}>View Details</Link> |{" "}
      <Link to={`/complaint/${complaint._id}/update`}>Update Status</Link>
    </div>
  );
};

export default ComplaintCard;
