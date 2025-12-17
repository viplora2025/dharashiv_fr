// types.ts
export type ComplaintStatus = "open" | "in_progress" | "resolved" | "closed";

// export interface Complaint {
//   id: string;
//   title: string;
//   description: string;
//   category: string;
//   taluka: string;
//   village: string;
//   createdAt: string;
//   reporterName?: string;
//   reporterPhone?: string;
//   attachments?: string[];
//   status: ComplaintStatus;
//   notes?: string;
// }

export interface Taluka {
  talukaId: string;
  name: {
    en: string;
    mr: string;
  };
  createdAt?: string;
}
// types.ts
export type Complaint = {
  _id: string;
  complaintId: string;
  subject: string;
  description: string;
  status: string;
  history?: { message: string; by?: string; timestamp?: string }[];
  media?: { type: string; url: string }[];
  department?: { name: string };     // add this
  subDepartment?: { name: string };  // add this
  village?: { name: string };
};
