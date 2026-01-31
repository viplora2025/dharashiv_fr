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
    <div className="bg-white dark:bg-slate-900/70 dark:backdrop-blur-xl rounded-[25px] p-6 shadow-sm border border-gray-100 dark:border-white/10 dark:shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-md transition-all duration-300">
      <h5 className="font-bold text-lg">{complaint.subject}</h5>
      <p className="text-sm text-gray-600 dark:text-gray-300">ID: {complaint.complaintId}</p>
      <p className="text-sm">Status: <span className="font-semibold">{complaint.status}</span></p>
      <p className="text-sm">Filed By: {complaint.filedBy?.name || "N/A"}</p>
      <div className="mt-2 text-sm text-orange-500 font-medium">
        <Link to={`/complaint/${complaint._id}`} className="hover:underline">View Details</Link>
        <span className="mx-2 text-gray-400">|</span>
        <Link to={`/complaint/${complaint._id}/update`} className="hover:underline">Update Status</Link>
      </div>
    </div>
  );
};

export default ComplaintCard;
