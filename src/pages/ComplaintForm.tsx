// // // // // // // // "use client";
// // // // // // // // import React, { useState } from "react";
// // // // // // // // import { api } from "@/lib/api";
// // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // import Input from "@/components/ui/input";
// // // // // // // // import { Button } from "@/components/ui/button";
// // // // // // // // import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

// // // // // // // // export default function ComplaintForm(){
// // // // // // // //   const [title, setTitle] = useState("");
// // // // // // // //   const [desc, setDesc] = useState("");
// // // // // // // //   const [category, setCategory] = useState("Road");
// // // // // // // //   const [taluka, setTaluka] = useState("");
// // // // // // // //   const [village, setVillage] = useState("");
// // // // // // // //   const [reporter, setReporter] = useState("");
// // // // // // // //   const [phone, setPhone] = useState("");
// // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // //   const nav = useNavigate();

// // // // // // // //   const submit = async (e?:React.FormEvent) => {
// // // // // // // //     e?.preventDefault();
// // // // // // // //     if (!title || !taluka || !village) { alert("Please fill required fields"); return; }
// // // // // // // //     setLoading(true);
// // // // // // // //     await api.createComplaint({
// // // // // // // //       title, description: desc, category, taluka, village, reporterName: reporter, reporterPhone: phone, attachments: []
// // // // // // // //     } as any);
// // // // // // // //     setLoading(false);
// // // // // // // //     alert("Complaint submitted — thank you!");
// // // // // // // //     nav("/complaints");
// // // // // // // //   };

// // // // // // // //   // Example taluka & village options — replace or load from API
// // // // // // // //   const talukaOptions = ["Taluka A", "Taluka B", "Taluka C"];
// // // // // // // //   const villageOptions = taluka === "Taluka A" ? ["Village 1","Village 2"] : taluka === "Taluka B" ? ["Village 3","Village 4"] : ["Village 5"];

// // // // // // // //   return (
// // // // // // // //     <div className="min-h-screen w-full flex items-center justify-center p-6 bg-gradient-to-br from-white to-gray-50">
// // // // // // // //       <Card className="max-w-xl w-full">
// // // // // // // //         <form onSubmit={submit}>
// // // // // // // //           <CardHeader>
// // // // // // // //             <CardTitle>Submit a Complaint</CardTitle>
// // // // // // // //             <p className="text-sm text-gray-600">Tell us your problem. The local admin will review and take action.</p>
// // // // // // // //           </CardHeader>

// // // // // // // //           <CardContent>
// // // // // // // //             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// // // // // // // //               <Input placeholder="Title" value={title} onChange={(e)=>setTitle((e.target as HTMLInputElement).value)} />
// // // // // // // //               <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border p-2 rounded">
// // // // // // // //                 <option>Road</option>
// // // // // // // //                 <option>Water</option>
// // // // // // // //                 <option>Electricity</option>
// // // // // // // //                 <option>Sanitation</option>
// // // // // // // //                 <option>Other</option>
// // // // // // // //               </select>

// // // // // // // //               <select value={taluka} onChange={(e)=>setTaluka(e.target.value)} className="border p-2 rounded">
// // // // // // // //                 <option value="">Select Taluka</option>
// // // // // // // //                 {talukaOptions.map(t=> <option key={t} value={t}>{t}</option>)}
// // // // // // // //               </select>

// // // // // // // //               <select value={village} onChange={(e)=>setVillage(e.target.value)} className="border p-2 rounded">
// // // // // // // //                 <option value="">Select Village</option>
// // // // // // // //                 {villageOptions.map(v=> <option key={v} value={v}>{v}</option>)}
// // // // // // // //               </select>

// // // // // // // //               <Input placeholder="Your name (optional)" value={reporter} onChange={(e)=>setReporter((e.target as HTMLInputElement).value)} />
// // // // // // // //               <Input placeholder="Phone (optional)" value={phone} onChange={(e)=>setPhone((e.target as HTMLInputElement).value)} />

// // // // // // // //               <textarea rows={4} placeholder="Describe the issue..." value={desc} onChange={(e)=>setDesc(e.target.value)} className="col-span-1 md:col-span-2 border p-2 rounded" />
// // // // // // // //             </div>
// // // // // // // //           </CardContent>

// // // // // // // //           <CardFooter className="flex justify-end gap-2">
// // // // // // // //             <Button variant="default" onClick={()=>{}}>Cancel</Button>
// // // // // // // //             <Button type="submit" variant="primary" loading={loading}>Submit Complaint</Button>
// // // // // // // //           </CardFooter>
// // // // // // // //         </form>
// // // // // // // //       </Card>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }


// // // // // // // // src/pages/AdminDashboard.tsx
// // // // // // // "use client";
// // // // // // // import React, { useEffect, useMemo, useState } from "react";
// // // // // // // import { api } from "@/lib/api";
// // // // // // // import type { Complaint } from "../types";
// // // // // // // import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// // // // // // // import { Button } from "@/components/ui/button";

// // // // // // // export default function AdminDashboard() {
// // // // // // //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// // // // // // //   const [loading, setLoading] = useState(true);

// // // // // // //   // Filters
// // // // // // //   const [taluka, setTaluka] = useState<string>("");
// // // // // // //   const [village, setVillage] = useState<string>("");
// // // // // // //   const [status, setStatus] = useState<string>("");

// // // // // // //   useEffect(() => {
// // // // // // //     load();
// // // // // // //   }, []);

// // // // // // //   async function load() {
// // // // // // //     setLoading(true);
// // // // // // //     const all = await api.listComplaints();
// // // // // // //     setComplaints(all);
// // // // // // //     setLoading(false);
// // // // // // //   }

// // // // // // //   const talukas = useMemo(
// // // // // // //     () => Array.from(new Set(complaints.map((c) => c.taluka))).sort(),
// // // // // // //     [complaints]
// // // // // // //   );
// // // // // // //   const villages = useMemo(
// // // // // // //     () =>
// // // // // // //       taluka
// // // // // // //         ? Array.from(new Set(complaints.filter((c) => c.taluka === taluka).map((c) => c.village))).sort()
// // // // // // //         : Array.from(new Set(complaints.map((c) => c.village))).sort(),
// // // // // // //     [complaints, taluka]
// // // // // // //   );

// // // // // // //   const filtered = complaints.filter(
// // // // // // //     (c) =>
// // // // // // //       (taluka ? c.taluka === taluka : true) &&
// // // // // // //       (village ? c.village === village : true) &&
// // // // // // //       (status ? c.status === status : true)
// // // // // // //   );

// // // // // // //   const markResolved = async (id: string) => {
// // // // // // //     await api.updateComplaint(id, { status: "resolved" });
// // // // // // //     await load();
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     // Full viewport layout
// // // // // // //     <div className="min-h-screen flex flex-col bg-gray-100">
// // // // // // //       <main className="flex-1 p-6 overflow-auto">
// // // // // // //         <div className="max-w-[1200px] mx-auto">
// // // // // // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// // // // // // //             {/* Filters */}
// // // // // // //             <Card className="p-4 h-full">
// // // // // // //               <CardHeader>
// // // // // // //                 <CardTitle>Filters</CardTitle>
// // // // // // //               </CardHeader>
// // // // // // //               <CardContent>
// // // // // // //                 <div className="flex flex-col gap-3">
// // // // // // //                   <label className="text-sm">Taluka</label>
// // // // // // //                   <select
// // // // // // //                     value={taluka}
// // // // // // //                     onChange={(e) => setTaluka(e.target.value)}
// // // // // // //                     className="border p-2 rounded"
// // // // // // //                   >
// // // // // // //                     <option value="">All Talukas</option>
// // // // // // //                     {talukas.map((t) => (
// // // // // // //                       <option key={t} value={t}>
// // // // // // //                         {t}
// // // // // // //                       </option>
// // // // // // //                     ))}
// // // // // // //                   </select>

// // // // // // //                   <label className="text-sm">Village</label>
// // // // // // //                   <select
// // // // // // //                     value={village}
// // // // // // //                     onChange={(e) => setVillage(e.target.value)}
// // // // // // //                     className="border p-2 rounded"
// // // // // // //                   >
// // // // // // //                     <option value="">All Villages</option>
// // // // // // //                     {villages.map((v) => (
// // // // // // //                       <option key={v} value={v}>
// // // // // // //                         {v}
// // // // // // //                       </option>
// // // // // // //                     ))}
// // // // // // //                   </select>

// // // // // // //                   <label className="text-sm">Status</label>
// // // // // // //                   <select
// // // // // // //                     value={status}
// // // // // // //                     onChange={(e) => setStatus(e.target.value)}
// // // // // // //                     className="border p-2 rounded"
// // // // // // //                   >
// // // // // // //                     <option value="">All</option>
// // // // // // //                     <option value="open">Open</option>
// // // // // // //                     <option value="in_progress">In Progress</option>
// // // // // // //                     <option value="resolved">Resolved</option>
// // // // // // //                   </select>

// // // // // // //                   <div className="flex gap-2 mt-2">
// // // // // // //                     {/* Reset Button */}
// // // // // // //                     <Button
// // // // // // //                       className="bg-orange-500 hover:bg-orange-600 text-white"
// // // // // // //                       onClick={() => {
// // // // // // //                         setTaluka("");
// // // // // // //                         setVillage("");
// // // // // // //                         setStatus("");
// // // // // // //                       }}
// // // // // // //                     >
// // // // // // //                       Reset
// // // // // // //                     </Button>

// // // // // // //                     {/* Export Button */}
// // // // // // //                     <Button className="bg-orange-500 hover:bg-orange-600 text-white">
// // // // // // //                       Export
// // // // // // //                     </Button>
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               </CardContent>
// // // // // // //             </Card>

// // // // // // //             {/* Complaints List */}
// // // // // // //             <div className="md:col-span-2">
// // // // // // //               <Card className="mb-4 p-4">
// // // // // // //                 <CardHeader>
// // // // // // //                   <CardTitle>Complaints ({filtered.length})</CardTitle>
// // // // // // //                 </CardHeader>
// // // // // // //                 <CardContent>
// // // // // // //                   {loading ? (
// // // // // // //                     <div>Loading…</div>
// // // // // // //                   ) : filtered.length === 0 ? (
// // // // // // //                     <div className="text-gray-500">No complaints found</div>
// // // // // // //                   ) : (
// // // // // // //                     <div className="flex flex-col gap-3">
// // // // // // //                       {filtered.map((c) => (
// // // // // // //                         <div
// // // // // // //                           key={c.id}
// // // // // // //                           className="flex items-start gap-4 p-3 bg-white rounded shadow-sm"
// // // // // // //                         >
// // // // // // //                           <div className="flex-1">
// // // // // // //                             <div className="flex justify-between items-start">
// // // // // // //                               <div>
// // // // // // //                                 <div className="font-semibold">{c.title}</div>
// // // // // // //                                 <div className="text-sm text-gray-600">
// // // // // // //                                   {c.category} • {c.taluka}, {c.village}
// // // // // // //                                 </div>
// // // // // // //                               </div>
// // // // // // //                               <div className="text-sm text-gray-500">
// // // // // // //                                 {new Date(c.createdAt).toLocaleString()}
// // // // // // //                               </div>
// // // // // // //                             </div>

// // // // // // //                             <p className="mt-2 text-sm text-gray-700">{c.description}</p>
// // // // // // //                             <div className="mt-2 text-xs text-gray-500">
// // // // // // //                               Status: <strong>{c.status}</strong>
// // // // // // //                             </div>
// // // // // // //                           </div>

// // // // // // //                           <div className="flex flex-col gap-2">
// // // // // // //                             <Button
// // // // // // //                               size="sm"
// // // // // // //                               variant="outline"
// // // // // // //                               onClick={() => navigator.clipboard.writeText(c.id)}
// // // // // // //                             >
// // // // // // //                               Copy ID
// // // // // // //                             </Button>
// // // // // // //                             {c.status !== "resolved" && (
// // // // // // //                               <Button
// // // // // // //                                 size="sm"
// // // // // // //                                 className="bg-orange-500 hover:bg-orange-600 text-white"
// // // // // // //                                 onClick={() => markResolved(c.id)}
// // // // // // //                               >
// // // // // // //                                 Mark Resolved
// // // // // // //                               </Button>
// // // // // // //                             )}
// // // // // // //                           </div>
// // // // // // //                         </div>
// // // // // // //                       ))}
// // // // // // //                     </div>
// // // // // // //                   )}
// // // // // // //                 </CardContent>
// // // // // // //               </Card>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </main>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }



// // // // // // // // src/pages/ComplaintForm.tsx
// // // // // // // // "use client";
// // // // // // // // import React, { useState } from "react";
// // // // // // // // import { api } from "@/lib/api";
// // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // import Input from "@/components/ui/input";
// // // // // // // // import { Button } from "@/components/ui/button";
// // // // // // // // import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

// // // // // // // // export default function ComplaintForm(){
// // // // // // // //   const [title, setTitle] = useState("");
// // // // // // // //   const [desc, setDesc] = useState("");
// // // // // // // //   const [category, setCategory] = useState("Road");
// // // // // // // //   const [taluka, setTaluka] = useState("");
// // // // // // // //   const [village, setVillage] = useState("");
// // // // // // // //   const [reporter, setReporter] = useState("");
// // // // // // // //   const [phone, setPhone] = useState("");
// // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // //   const nav = useNavigate();

// // // // // // // //   const submit = async (e?:React.FormEvent) => {
// // // // // // // //     e?.preventDefault();
// // // // // // // //     if (!title || !taluka || !village) { alert("Please fill required fields"); return; }
// // // // // // // //     setLoading(true);
// // // // // // // //     await api.createComplaint({
// // // // // // // //       title, description: desc, category, taluka, village, reporterName: reporter, reporterPhone: phone, attachments: []
// // // // // // // //     } as any);
// // // // // // // //     setLoading(false);
// // // // // // // //     alert("Complaint submitted — thank you!");
// // // // // // // //     nav("/dashboard/complaints"); // <--- keep inside dashboard layout
// // // // // // // //   };

// // // // // // // //   const talukaOptions = ["Taluka A", "Taluka B", "Taluka C"];
// // // // // // // //   const villageOptions = taluka === "Taluka A" ? ["Village 1","Village 2"] : taluka === "Taluka B" ? ["Village 3","Village 4"] : ["Village 5"];

// // // // // // // //   return (
// // // // // // // //     <div className="min-h-screen w-full flex items-center justify-center p-6 bg-gradient-to-br from-white to-gray-50">
// // // // // // // //       <Card className="max-w-xl w-full">
// // // // // // // //         <form onSubmit={submit}>
// // // // // // // //           <CardHeader>
// // // // // // // //             <CardTitle>Submit a Complaint</CardTitle>
// // // // // // // //             <p className="text-sm text-gray-600">Tell us your problem. The local admin will review and take action.</p>
// // // // // // // //           </CardHeader>

// // // // // // // //           <CardContent>
// // // // // // // //             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// // // // // // // //               <Input placeholder="Title" value={title} onChange={(e)=>setTitle((e.target as HTMLInputElement).value)} />
// // // // // // // //               <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border p-2 rounded">
// // // // // // // //                 <option>Road</option>
// // // // // // // //                 <option>Water</option>
// // // // // // // //                 <option>Electricity</option>
// // // // // // // //                 <option>Sanitation</option>
// // // // // // // //                 <option>Other</option>
// // // // // // // //               </select>

// // // // // // // //               <select value={taluka} onChange={(e)=>setTaluka(e.target.value)} className="border p-2 rounded">
// // // // // // // //                 <option value="">Select Taluka</option>
// // // // // // // //                 {talukaOptions.map(t=> <option key={t} value={t}>{t}</option>)}
// // // // // // // //               </select>

// // // // // // // //               <select value={village} onChange={(e)=>setVillage(e.target.value)} className="border p-2 rounded">
// // // // // // // //                 <option value="">Select Village</option>
// // // // // // // //                 {villageOptions.map(v=> <option key={v} value={v}>{v}</option>)}
// // // // // // // //               </select>

// // // // // // // //               <Input placeholder="Your name (optional)" value={reporter} onChange={(e)=>setReporter((e.target as HTMLInputElement).value)} />
// // // // // // // //               <Input placeholder="Phone (optional)" value={phone} onChange={(e)=>setPhone((e.target as HTMLInputElement).value)} />

// // // // // // // //               <textarea rows={4} placeholder="Describe the issue..." value={desc} onChange={(e)=>setDesc(e.target.value)} className="col-span-1 md:col-span-2 border p-2 rounded" />
// // // // // // // //             </div>
// // // // // // // //           </CardContent>

// // // // // // // //           <CardFooter className="flex justify-end gap-2">
// // // // // // // //             <Button variant="default" onClick={()=>{}}>Cancel</Button>
// // // // // // // //             <Button type="submit" variant="primary" loading={loading}>Submit Complaint</Button>
// // // // // // // //           </CardFooter>
// // // // // // // //         </form>
// // // // // // // //       </Card>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }



// // // // // // "use client";
// // // // // // import React, { useEffect, useMemo, useState } from "react";
// // // // // // import { api } from "@/lib/api";
// // // // // // import type { Complaint } from "../types";
// // // // // // import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// // // // // // import { Button } from "@/components/ui/button";

// // // // // // export default function ComplaintForm() {
// // // // // //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// // // // // //   const [loading, setLoading] = useState(true);

// // // // // //   // Filters
// // // // // //   const [taluka, setTaluka] = useState<string>("");
// // // // // //   const [village, setVillage] = useState<string>("");
// // // // // //   const [status, setStatus] = useState<string>("");

// // // // // //   useEffect(() => {
// // // // // //     load();
// // // // // //   }, []);

// // // // // //   async function load() {
// // // // // //     setLoading(true);
// // // // // //     const all = await api.listComplaints();
// // // // // //     setComplaints(all);
// // // // // //     setLoading(false);
// // // // // //   }

// // // // // //   const talukas = useMemo(
// // // // // //     () => Array.from(new Set(complaints.map((c) => c.taluka))).sort(),
// // // // // //     [complaints]
// // // // // //   );
// // // // // //   const villages = useMemo(
// // // // // //     () =>
// // // // // //       taluka
// // // // // //         ? Array.from(new Set(complaints.filter((c) => c.taluka === taluka).map((c) => c.village))).sort()
// // // // // //         : Array.from(new Set(complaints.map((c) => c.village))).sort(),
// // // // // //     [complaints, taluka]
// // // // // //   );

// // // // // //   const filtered = complaints.filter(
// // // // // //     (c) =>
// // // // // //       (taluka ? c.taluka === taluka : true) &&
// // // // // //       (village ? c.village === village : true) &&
// // // // // //       (status ? c.status === status : true)
// // // // // //   );

// // // // // //   const markResolved = async (id: string) => {
// // // // // //     await api.updateComplaint(id, { status: "resolved" });
// // // // // //     await load();
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="w-full">
// // // // // //       <main className="flex-1 p-0 md:p-6 overflow-auto">
// // // // // //         <div className="w-full">
// // // // // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// // // // // //             {/* Filters */}
// // // // // //             <Card className="p-4 w-full md:w-auto">
// // // // // //               <CardHeader>
// // // // // //                 <CardTitle>Filters</CardTitle>
// // // // // //               </CardHeader>
// // // // // //               <CardContent>
// // // // // //                 <div className="flex flex-col gap-3">
// // // // // //                   <label className="text-sm">Taluka</label>
// // // // // //                   <select
// // // // // //                     value={taluka}
// // // // // //                     onChange={(e) => setTaluka(e.target.value)}
// // // // // //                     className="border p-2 rounded w-full"
// // // // // //                   >
// // // // // //                     <option value="">All Talukas</option>
// // // // // //                     {talukas.map((t) => (
// // // // // //                       <option key={t} value={t}>
// // // // // //                         {t}
// // // // // //                       </option>
// // // // // //                     ))}
// // // // // //                   </select>

// // // // // //                   <label className="text-sm">Village</label>
// // // // // //                   <select
// // // // // //                     value={village}
// // // // // //                     onChange={(e) => setVillage(e.target.value)}
// // // // // //                     className="border p-2 rounded w-full"
// // // // // //                   >
// // // // // //                     <option value="">All Villages</option>
// // // // // //                     {villages.map((v) => (
// // // // // //                       <option key={v} value={v}>
// // // // // //                         {v}
// // // // // //                       </option>
// // // // // //                     ))}
// // // // // //                   </select>

// // // // // //                   <label className="text-sm">Status</label>
// // // // // //                   <select
// // // // // //                     value={status}
// // // // // //                     onChange={(e) => setStatus(e.target.value)}
// // // // // //                     className="border p-2 rounded w-full"
// // // // // //                   >
// // // // // //                     <option value="">All</option>
// // // // // //                     <option value="open">Open</option>
// // // // // //                     <option value="in_progress">In Progress</option>
// // // // // //                     <option value="resolved">Resolved</option>
// // // // // //                   </select>

// // // // // //                   <div className="flex gap-2 mt-2 flex-wrap">
// // // // // //                     <Button
// // // // // //                      className="w-full justify-center text-white"
// // // // // //                   style={{ backgroundColor: "#FF7A00" }}
// // // // // //                       onClick={() => {
// // // // // //                         setTaluka("");
// // // // // //                         setVillage("");
// // // // // //                         setStatus("");
// // // // // //                       }}
// // // // // //                     >
// // // // // //                       Reset
// // // // // //                     </Button>

// // // // // //                     <Button
// // // // // //                      className="w-full justify-center text-white"
// // // // // //                   style={{ backgroundColor: "#FF7A00" }}
// // // // // //                     >
// // // // // //                       Export
// // // // // //                     </Button>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               </CardContent>
// // // // // //             </Card>

// // // // // //             {/* Complaints List */}
// // // // // //             <div className="md:col-span-2">
// // // // // //               <Card className="mb-4 p-4 w-full">
// // // // // //                 <CardHeader>
// // // // // //                   <CardTitle>Complaints ({filtered.length})</CardTitle>
// // // // // //                 </CardHeader>
// // // // // //                 <CardContent>
// // // // // //                   {loading ? (
// // // // // //                     <div>Loading…</div>
// // // // // //                   ) : filtered.length === 0 ? (
// // // // // //                     <div className="text-gray-500">No complaints found</div>
// // // // // //                   ) : (
// // // // // //                     <div className="flex flex-col gap-3">
// // // // // //                       {filtered.map((c) => (
// // // // // //                         <div
// // // // // //                           key={c.id}
// // // // // //                           className="flex flex-col md:flex-row items-start md:items-center gap-4 p-3 bg-white rounded shadow-sm w-full"
// // // // // //                         >
// // // // // //                           <div className="flex-1">
// // // // // //                             <div className="flex justify-between items-start md:items-center flex-col md:flex-row">
// // // // // //                               <div>
// // // // // //                                 <div className="font-semibold">{c.title}</div>
// // // // // //                                 <div className="text-sm text-gray-600">
// // // // // //                                   {c.category} • {c.taluka}, {c.village}
// // // // // //                                 </div>
// // // // // //                               </div>
// // // // // //                               <div className="text-sm text-gray-500 mt-1 md:mt-0">
// // // // // //                                 {new Date(c.createdAt).toLocaleString()}
// // // // // //                               </div>
// // // // // //                             </div>

// // // // // //                             <p className="mt-2 text-sm text-gray-700">{c.description}</p>
// // // // // //                             <div className="mt-2 text-xs text-gray-500">
// // // // // //                               Status: <strong>{c.status}</strong>
// // // // // //                             </div>
// // // // // //                           </div>

// // // // // //                           <div className="flex flex-col gap-2 mt-2 md:mt-0">
// // // // // //                             <Button
// // // // // //                               size="sm"
// // // // // //                               variant="outline"
// // // // // //                               className="w-full md:w-auto"
// // // // // //                               onClick={() => navigator.clipboard.writeText(c.id)}
// // // // // //                             >
// // // // // //                               Copy ID
// // // // // //                             </Button>
// // // // // //                             {c.status !== "resolved" && (
// // // // // //                               <Button
// // // // // //                                 size="sm"
// // // // // //                                 className="bg-orange-500 hover:bg-orange-600 text-white w-full md:w-auto"
// // // // // //                                 onClick={() => markResolved(c.id)}
// // // // // //                               >
// // // // // //                                 Mark Resolved
// // // // // //                               </Button>
// // // // // //                             )}
// // // // // //                           </div>
// // // // // //                         </div>
// // // // // //                       ))}
// // // // // //                     </div>
// // // // // //                   )}
// // // // // //                 </CardContent>
// // // // // //               </Card>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </main>
// // // // // //     </div>
// // // // // //   );
// // // // // // }


// // // // // "use client";
// // // // // import React, { useEffect, useMemo, useState } from "react";
// // // // // import { api } from "@/lib/api";
// // // // // import type { Complaint } from "../types";
// // // // // import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// // // // // import { Button } from "@/components/ui/button";

// // // // // export default function ComplaintDashboard() {
// // // // //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   // Filters
// // // // //   const [taluka, setTaluka] = useState<string>("");
// // // // //   const [village, setVillage] = useState<string>("");
// // // // //   const [status, setStatus] = useState<string>("");

// // // // //   useEffect(() => {
// // // // //     load();
// // // // //   }, []);

// // // // //   async function load() {
// // // // //     setLoading(true);
// // // // //     const all = await api.listComplaints();
// // // // //     setComplaints(all);
// // // // //     setLoading(false);
// // // // //   }

// // // // //   const talukas = useMemo(
// // // // //     () => Array.from(new Set(complaints.map((c) => c.taluka))).sort(),
// // // // //     [complaints]
// // // // //   );

// // // // //   const villages = useMemo(
// // // // //     () =>
// // // // //       taluka
// // // // //         ? Array.from(new Set(complaints.filter((c) => c.taluka === taluka).map((c) => c.village))).sort()
// // // // //         : Array.from(new Set(complaints.map((c) => c.village))).sort(),
// // // // //     [complaints, taluka]
// // // // //   );

// // // // //   const filtered = complaints.filter(
// // // // //     (c) =>
// // // // //       (taluka ? c.taluka === taluka : true) &&
// // // // //       (village ? c.village === village : true) &&
// // // // //       (status ? c.status === status : true)
// // // // //   );

// // // // //   const markResolved = async (id: string) => {
// // // // //     await api.updateComplaint(id, { status: "resolved" });
// // // // //     await load();
// // // // //   };

// // // // //   return (
// // // // //     <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
// // // // //       <main className="flex-1 p-4 md:p-6 overflow-auto flex flex-col">
// // // // //         {/* Full width grid */}
// // // // //         <div className="w-full flex-1 flex">
// // // // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full h-full">
// // // // //             {/* Filters */}
// // // // //             <Card className="p-4 w-full h-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm">
// // // // //               <CardHeader>
// // // // //                 <CardTitle>Filters</CardTitle>
// // // // //               </CardHeader>
// // // // //               <CardContent className="flex flex-col gap-3">
// // // // //                 <div>
// // // // //                   <label className="text-sm">Taluka</label>
// // // // //                   <select
// // // // //                     value={taluka}
// // // // //                     onChange={(e) => setTaluka(e.target.value)}
// // // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
// // // // //                   >
// // // // //                     <option value="">All Talukas</option>
// // // // //                     {talukas.map((t) => (
// // // // //                       <option key={t} value={t}>
// // // // //                         {t}
// // // // //                       </option>
// // // // //                     ))}
// // // // //                   </select>
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label className="text-sm">Village</label>
// // // // //                   <select
// // // // //                     value={village}
// // // // //                     onChange={(e) => setVillage(e.target.value)}
// // // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
// // // // //                   >
// // // // //                     <option value="">All Villages</option>
// // // // //                     {villages.map((v) => (
// // // // //                       <option key={v} value={v}>
// // // // //                         {v}
// // // // //                       </option>
// // // // //                     ))}
// // // // //                   </select>
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label className="text-sm">Status</label>
// // // // //                   <select
// // // // //                     value={status}
// // // // //                     onChange={(e) => setStatus(e.target.value)}
// // // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
// // // // //                   >
// // // // //                     <option value="">All</option>
// // // // //                     <option value="open">Open</option>
// // // // //                     <option value="in_progress">In Progress</option>
// // // // //                     <option value="resolved">Resolved</option>
// // // // //                   </select>
// // // // //                 </div>

// // // // //                 <div className="flex gap-2 mt-2 flex-wrap">
// // // // //                   <Button
// // // // //                     className="w-full justify-center text-white"
// // // // //                     style={{ backgroundColor: "#FF7A00" }}
// // // // //                     onClick={() => {
// // // // //                       setTaluka("");
// // // // //                       setVillage("");
// // // // //                       setStatus("");
// // // // //                     }}
// // // // //                   >
// // // // //                     Reset
// // // // //                   </Button>
// // // // //                   <Button
// // // // //                     className="w-full justify-center text-white"
// // // // //                     style={{ backgroundColor: "#FF7A00" }}
// // // // //                   >
// // // // //                     Export
// // // // //                   </Button>
// // // // //                 </div>
// // // // //               </CardContent>
// // // // //             </Card>

// // // // //             {/* Complaints List */}
// // // // //             <div className="md:col-span-2 flex flex-col w-full h-full">
// // // // //               <Card className="mb-4 p-4 w-full h-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm flex flex-col">
// // // // //                 <CardHeader>
// // // // //                   <CardTitle>Complaints ({filtered.length})</CardTitle>
// // // // //                 </CardHeader>
// // // // //                 <CardContent className="flex-1 overflow-auto">
// // // // //                   {loading ? (
// // // // //                     <div>Loading…</div>
// // // // //                   ) : filtered.length === 0 ? (
// // // // //                     <div className="text-gray-500 dark:text-gray-400">No complaints found</div>
// // // // //                   ) : (
// // // // //                     <div className="flex flex-col gap-3">
// // // // //                       {filtered.map((c) => (
// // // // //                         <div
// // // // //                           key={c.id}
// // // // //                           className="flex flex-col md:flex-row items-start md:items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded shadow-sm w-full"
// // // // //                         >
// // // // //                           <div className="flex-1">
// // // // //                             <div className="flex justify-between items-start md:items-center flex-col md:flex-row">
// // // // //                               <div>
// // // // //                                 <div className="font-semibold">{c.title}</div>
// // // // //                                 <div className="text-sm text-gray-600 dark:text-gray-300">
// // // // //                                   {c.category} • {c.taluka}, {c.village}
// // // // //                                 </div>
// // // // //                               </div>
// // // // //                               <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
// // // // //                                 {new Date(c.createdAt).toLocaleString()}
// // // // //                               </div>
// // // // //                             </div>

// // // // //                             <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{c.description}</p>
// // // // //                             <div className="mt-2 text-xs text-gray-500 dark:text-gray-300">
// // // // //                               Status: <strong>{c.status}</strong>
// // // // //                             </div>
// // // // //                           </div>

// // // // //                           <div className="flex flex-col gap-2 mt-2 md:mt-0">
// // // // //                             <Button
// // // // //                               size="sm"
// // // // //                               variant="outline"
// // // // //                               className="w-full md:w-auto text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
// // // // //                               onClick={() => navigator.clipboard.writeText(c.id)}
// // // // //                             >
// // // // //                               Copy ID
// // // // //                             </Button>
// // // // //                             {c.status !== "resolved" && (
// // // // //                               <Button
// // // // //                                 size="sm"
// // // // //                                 className="bg-orange-500 hover:bg-orange-600 text-white w-full md:w-auto"
// // // // //                                 onClick={() => markResolved(c.id)}
// // // // //                               >
// // // // //                                 Mark Resolved
// // // // //                               </Button>
// // // // //                             )}
// // // // //                           </div>
// // // // //                         </div>
// // // // //                       ))}
// // // // //                     </div>
// // // // //                   )}
// // // // //                 </CardContent>
// // // // //               </Card>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </main>
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // // "use client";
// // // // // import React, { useEffect, useState } from "react";
// // // // // import { api } from "@/lib/api";
// // // // // import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
// // // // // import { Button } from "@/components/ui/button";

// // // // // type Complaint = {
// // // // //   id: string;
// // // // //   title: string;
// // // // //   description: string;
// // // // //   category: string;
// // // // //   taluka: string;
// // // // //   village: string;
// // // // //   status: string;
// // // // //   createdAt: string;
// // // // // };

// // // // // export default function ComplaintDashboard() {
// // // // //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   const [filters, setFilters] = useState({
// // // // //     taluka: "",
// // // // //     village: "",
// // // // //     status: "",
// // // // //   });

// // // // //   useEffect(() => {
// // // // //     load();
// // // // //   }, []);

// // // // //   async function load() {
// // // // //     setLoading(true);
// // // // //     const all = await api.listComplaints();
// // // // //     setComplaints(all);
// // // // //     setLoading(false);
// // // // //   }

// // // // //   const talukas = Array.from(new Set(complaints.map((c) => c.taluka))).sort();
// // // // //   const villages = filters.taluka
// // // // //     ? Array.from(new Set(complaints.filter((c) => c.taluka === filters.taluka).map((c) => c.village))).sort()
// // // // //     : Array.from(new Set(complaints.map((c) => c.village))).sort();

// // // // //   const statuses = ["open", "in_progress", "resolved"];

// // // // //   const filteredComplaints = complaints.filter((c) =>
// // // // //     Object.entries(filters).every(([key, value]) => (value ? c[key as keyof Complaint] === value : true))
// // // // //   );

// // // // //   const markResolved = async (id: string) => {
// // // // //     await api.updateComplaint(id, { status: "resolved" });
// // // // //     await load();
// // // // //   };

// // // // //   return (
// // // // //     <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
// // // // //       <main className="flex-1 p-6 overflow-auto">
// // // // //         <div className="w-full max-w-full">
// // // // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
// // // // //             {/* Filters */}
// // // // //             <Card className="p-4 w-full md:w-auto h-full bg-white dark:bg-gray-800">
// // // // //               <CardHeader>
// // // // //                 <CardTitle>Filters</CardTitle>
// // // // //               </CardHeader>
// // // // //               <CardContent className="flex flex-col gap-3">
// // // // //                 <div>
// // // // //                   <label className="text-sm">Taluka</label>
// // // // //                   <select
// // // // //                     value={filters.taluka}
// // // // //                     onChange={(e) => setFilters({ ...filters, taluka: e.target.value, village: "" })}
// // // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 dark:text-gray-100"
// // // // //                   >
// // // // //                     <option value="">All Talukas</option>
// // // // //                     {talukas.map((t) => (
// // // // //                       <option key={t} value={t}>
// // // // //                         {t}
// // // // //                       </option>
// // // // //                     ))}
// // // // //                   </select>
// // // // //                 </div>

// // // // //                 <div >
// // // // //                   <label className="text-sm">Village</label>
// // // // //                   <select
// // // // //                     value={filters.village}
// // // // //                     onChange={(e) => setFilters({ ...filters, village: e.target.value })}
// // // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 dark:text-gray-100"
// // // // //                   >
// // // // //                     <option value="">All Villages</option>
// // // // //                     {villages.map((v) => (
// // // // //                       <option key={v} value={v}>
// // // // //                         {v}
// // // // //                       </option>
// // // // //                     ))}
// // // // //                   </select>
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <label className="text-sm">Status</label>
// // // // //                   <select
// // // // //                     value={filters.status}
// // // // //                     onChange={(e) => setFilters({ ...filters, status: e.target.value })}
// // // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 dark:text-gray-100"
// // // // //                   >
// // // // //                     <option value="">All</option>
// // // // //                     {statuses.map((s) => (
// // // // //                       <option key={s} value={s}>
// // // // //                         {s}
// // // // //                       </option>
// // // // //                     ))}
// // // // //                   </select>
// // // // //                 </div>

// // // // //                 <Button
// // // // //                   className="w-full md:w-auto mt-2 text-white"
// // // // //                   style={{ backgroundColor: "#FF7A00" }}
// // // // //                   onClick={() => setFilters({ taluka: "", village: "", status: "" })}
// // // // //                 >
// // // // //                   Reset
// // // // //                 </Button>
// // // // //               </CardContent>
// // // // //             </Card>

// // // // //             {/* Complaints List */}
// // // // //             <div className="md:col-span-2 w-full h-full">
// // // // //               <Card className="p-4 w-full h-full bg-white dark:bg-gray-800">
// // // // //                 <CardHeader>
// // // // //                   <CardTitle>Complaints ({filteredComplaints.length})</CardTitle>
// // // // //                 </CardHeader>
// // // // //                 <CardContent className="flex-1 overflow-auto">
// // // // //                   {loading ? (
// // // // //                     <div>Loading…</div>
// // // // //                   ) : filteredComplaints.length === 0 ? (
// // // // //                     <div className="text-gray-500 dark:text-gray-400">No complaints found</div>
// // // // //                   ) : (
// // // // //                     <div className="flex flex-col gap-3">
// // // // //                       {filteredComplaints.map((c) => (
// // // // //                         <div key={c.id} className="flex flex-col md:flex-row items-start md:items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded shadow-sm w-full">
// // // // //                           <div className="flex-1">
// // // // //                             <div className="flex justify-between flex-col md:flex-row items-start md:items-center">
// // // // //                               <div>
// // // // //                                 <div className="font-semibold">{c.title}</div>
// // // // //                                 <div className="text-sm text-gray-600 dark:text-gray-300">
// // // // //                                   {c.category} • {c.taluka}, {c.village}
// // // // //                                 </div>
// // // // //                               </div>
// // // // //                               <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
// // // // //                                 {new Date(c.createdAt).toLocaleString()}
// // // // //                               </div>
// // // // //                             </div>
// // // // //                             <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{c.description}</p>
// // // // //                             <div className="mt-2 text-xs text-gray-500 dark:text-gray-300">
// // // // //                               Status: <strong>{c.status}</strong>
// // // // //                             </div>
// // // // //                           </div>
// // // // //                           <div className="flex flex-col gap-2 mt-2 md:mt-0">
// // // // //                             <Button
// // // // //                               size="sm"
// // // // //                               variant="outline"
// // // // //                               className="w-full md:w-auto text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
// // // // //                               onClick={() => navigator.clipboard.writeText(c.id)}
// // // // //                             >
// // // // //                               Copy ID
// // // // //                             </Button>
// // // // //                             {c.status !== "resolved" && (
// // // // //                               <Button
// // // // //                                 size="sm"
// // // // //                                 className="bg-orange-500 hover:bg-orange-600 text-white w-full md:w-auto"
// // // // //                                 onClick={() => markResolved(c.id)}
// // // // //                               >
// // // // //                                 Mark Resolved
// // // // //                               </Button>
// // // // //                             )}
// // // // //                           </div>
// // // // //                         </div>
// // // // //                       ))}
// // // // //                     </div>
// // // // //                   )}
// // // // //                 </CardContent>
// // // // //               </Card>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </main>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // "use client";

// // // // import React, { useEffect, useMemo, useState } from "react";
// // // // import { api } from "@/lib/api";
// // // // import {
// // // //   Card,
// // // //   CardHeader,
// // // //   CardTitle,
// // // //   CardContent,
// // // //   CardFooter,
// // // // } from "@/components/ui/card";
// // // // import { Button } from "@/components/ui/button";

// // // // type Complaint = {
// // // //   id: string;
// // // //   title: string;
// // // //   description: string;
// // // //   category: string;
// // // //   taluka: string;
// // // //   village: string;
// // // //   status: string;
// // // //   createdAt: string; // ISO string
// // // // };

// // // // export default function ComplaintDashboard() {
// // // //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// // // //   const [loading, setLoading] = useState<boolean>(true);
// // // //   const [error, setError] = useState<string | null>(null);

// // // //   const [filters, setFilters] = useState({ taluka: "", village: "", status: "" });

// // // //   useEffect(() => {
// // // //     // initial load
// // // //     void load();
// // // //   }, []);

// // // //   async function load() {
// // // //     setLoading(true);
// // // //     setError(null);
// // // //     try {
// // // //       const all = await api.listComplaints();
// // // //       // defensively cast/normalize createdAt
// // // //       const normalized = (all || []).map((c: any) => ({
// // // //         ...c,
// // // //         createdAt: c.createdAt || new Date().toISOString(),
// // // //       })) as Complaint[];
// // // //       setComplaints(normalized);
// // // //     } catch (err) {
// // // //       console.error("Failed to load complaints", err);
// // // //       setError("Failed to load complaints. Try again.");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }

// // // //   const talukas = useMemo(
// // // //     () => Array.from(new Set(complaints.map((c) => c.taluka || ""))).filter(Boolean).sort(),
// // // //     [complaints]
// // // //   );

// // // //   const villages = useMemo(() => {
// // // //     const list = filters.taluka
// // // //       ? complaints.filter((c) => c.taluka === filters.taluka).map((c) => c.village)
// // // //       : complaints.map((c) => c.village);
// // // //     return Array.from(new Set(list.filter(Boolean))).sort();
// // // //   }, [complaints, filters.taluka]);

// // // //   const statuses = ["open", "in_progress", "resolved"];

// // // //   const filteredComplaints = useMemo(
// // // //     () =>
// // // //       complaints.filter((c) =>
// // // //         Object.entries(filters).every(([key, value]) => (value ? (c as any)[key] === value : true))
// // // //       ),
// // // //     [complaints, filters]
// // // //   );

// // // //   const markResolved = async (id: string) => {
// // // //     try {
// // // //       setLoading(true);
// // // //       await api.updateComplaint(id, { status: "resolved" });
// // // //       // optimistic update locally to reduce flicker
// // // //       setComplaints((prev) => prev.map((p) => (p.id === id ? { ...p, status: "resolved" } : p)));
// // // //     } catch (err) {
// // // //       console.error("Failed to mark resolved", err);
// // // //       setError("Failed to update complaint status.");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
// // // //       <main className="flex-1 p-6 overflow-auto">
// // // //         <div className="w-full max-w-full">
// // // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
// // // //             {/* Filters */}
// // // //             <Card className="p-4 w-full md:w-auto h-full bg-white dark:bg-gray-800">
// // // //               <CardHeader>
// // // //                 <CardTitle>Filters</CardTitle>
// // // //               </CardHeader>

// // // //               <CardContent className="flex flex-col gap-3">
// // // //                 <div>
// // // //                   <label className="text-sm">Taluka</label>
// // // //                   <select
// // // //                     aria-label="Filter by taluka"
// // // //                     value={filters.taluka}
// // // //                     onChange={(e) => setFilters({ ...filters, taluka: e.target.value, village: "" })}
// // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 dark:text-gray-100"
// // // //                   >
// // // //                     <option value="">All Talukas</option>
// // // //                     {talukas.map((t) => (
// // // //                       <option key={t} value={t}>
// // // //                         {t}
// // // //                       </option>
// // // //                     ))}
// // // //                   </select>
// // // //                 </div>

// // // //                 <div>
// // // //                   <label className="text-sm">Village</label>
// // // //                   <select
// // // //                     aria-label="Filter by village"
// // // //                     value={filters.village}
// // // //                     onChange={(e) => setFilters({ ...filters, village: e.target.value })}
// // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 dark:text-gray-100"
// // // //                   >
// // // //                     <option value="">All Villages</option>
// // // //                     {villages.map((v) => (
// // // //                       <option key={v} value={v}>
// // // //                         {v}
// // // //                       </option>
// // // //                     ))}
// // // //                   </select>
// // // //                 </div>

// // // //                 <div>
// // // //                   <label className="text-sm">Status</label>
// // // //                   <select
// // // //                     aria-label="Filter by status"
// // // //                     value={filters.status}
// // // //                     onChange={(e) => setFilters({ ...filters, status: e.target.value })}
// // // //                     className="border p-2 rounded w-full bg-white dark:bg-gray-700 dark:text-gray-100"
// // // //                   >
// // // //                     <option value="">All</option>
// // // //                     {statuses.map((s) => (
// // // //                       <option key={s} value={s}>
// // // //                         {s}
// // // //                       </option>
// // // //                     ))}
// // // //                   </select>
// // // //                 </div>

// // // //                 <div className="flex gap-2">
// // // //                   <Button
// // // //                     className="w-full md:w-auto mt-2 text-white"
// // // //                     style={{ backgroundColor: "#FF7A00" }}
// // // //                     onClick={() => setFilters({ taluka: "", village: "", status: "" })}
// // // //                   >
// // // //                     Reset
// // // //                   </Button>
// // // //                   <Button className="w-full md:w-auto mt-2" variant="ghost" onClick={() => void load()}>
// // // //                     Refresh
// // // //                   </Button>
// // // //                 </div>

// // // //                 {error && <div className="text-sm text-red-500">{error}</div>}
// // // //               </CardContent>
// // // //             </Card>

// // // //             {/* Complaints List */}
// // // //             <div className="md:col-span-2 w-full h-full">
// // // //               <Card className="p-4 w-full h-full bg-white dark:bg-gray-800">
// // // //                 <CardHeader>
// // // //                   <CardTitle>Complaints ({filteredComplaints.length})</CardTitle>
// // // //                 </CardHeader>

// // // //                 <CardContent className="flex-1 overflow-auto">
// // // //                   {loading ? (
// // // //                     <div className="p-6 text-center">Loading…</div>
// // // //                   ) : filteredComplaints.length === 0 ? (
// // // //                     <div className="p-6 text-center text-gray-500 dark:text-gray-400">No complaints found</div>
// // // //                   ) : (
// // // //                     <div className="flex flex-col gap-3">
// // // //                       {filteredComplaints.map((c) => (
// // // //                         <div
// // // //                           key={c.id}
// // // //                           className="flex flex-col md:flex-row items-start md:items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded shadow-sm w-full"
// // // //                         >
// // // //                           <div className="flex-1">
// // // //                             <div className="flex justify-between flex-col md:flex-row items-start md:items-center">
// // // //                               <div>
// // // //                                 <div className="font-semibold">{c.title}</div>
// // // //                                 <div className="text-sm text-gray-600 dark:text-gray-300">
// // // //                                   {c.category} • {c.taluka}, {c.village}
// // // //                                 </div>
// // // //                               </div>
// // // //                               <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
// // // //                                 {new Date(c.createdAt).toLocaleString()}
// // // //                               </div>
// // // //                             </div>

// // // //                             <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{c.description}</p>
// // // //                             <div className="mt-2 text-xs text-gray-500 dark:text-gray-300">
// // // //                               Status: <strong>{c.status}</strong>
// // // //                             </div>
// // // //                           </div>

// // // //                           <div className="flex flex-col gap-2 mt-2 md:mt-0">
// // // //                             <Button
// // // //                               size="sm"
// // // //                               variant="outline"
// // // //                               className="w-full md:w-auto text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
// // // //                               onClick={() => navigator.clipboard.writeText(c.id)}
// // // //                             >
// // // //                               Copy ID
// // // //                             </Button>

// // // //                             {c.status !== "resolved" && (
// // // //                               <Button
// // // //                                 size="sm"
// // // //                                 className="bg-orange-500 hover:bg-orange-600 text-white w-full md:w-auto"
// // // //                                 onClick={() => void markResolved(c.id)}
// // // //                               >
// // // //                                 Mark Resolved
// // // //                               </Button>
// // // //                             )}
// // // //                           </div>
// // // //                         </div>
// // // //                       ))}
// // // //                     </div>
// // // //                   )}
// // // //                 </CardContent>

// // // //                 <CardFooter />
// // // //               </Card>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </main>
// // // //     </div>
// // // //   );
// // // // }

// // // // "use client";
// // // // import React, { useEffect, useState } from "react";
// // // // import type { Complaint, ComplaintStatus } from "@/types";
// // // // import { api } from "@/lib/api";

// // // // export default function ComplaintsPage() {
// // // //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState("");
// // // //   const [search, setSearch] = useState("");
// // // //   const [statusFilter, setStatusFilter] = useState<ComplaintStatus | "all">("all");
// // // //   const [showForm, setShowForm] = useState(false);
// // // //   const [editing, setEditing] = useState<Complaint | null>(null);
// // // //   const [form, setForm] = useState<Omit<Complaint, "id" | "createdAt" | "status">>({
// // // //     title: "",
// // // //     description: "",
// // // //     category: "",
// // // //     taluka: "",
// // // //     village: "",
// // // //     reporterName: "",
// // // //     reporterPhone: "",
// // // //     attachments: [],
// // // //     notes: "",
// // // //   });

// // // //   const fetchComplaints = async () => {
// // // //     try {
// // // //       setLoading(true);
// // // //       const data = await api.listComplaints();
// // // //       setComplaints(data);
// // // //       setError("");
// // // //     } catch (err: any) {
// // // //       setError(err.message || "Error fetching complaints");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   useEffect(() => { fetchComplaints(); }, []);

// // // //   const openCreate = () => {
// // // //     setEditing(null);
// // // //     setForm({
// // // //       title: "",
// // // //       description: "",
// // // //       category: "",
// // // //       taluka: "",
// // // //       village: "",
// // // //       reporterName: "",
// // // //       reporterPhone: "",
// // // //       attachments: [],
// // // //       notes: "",
// // // //     });
// // // //     setShowForm(true);
// // // //   };

// // // //   const openEdit = (c: Complaint) => {
// // // //     setEditing(c);
// // // //     setForm({ ...c });
// // // //     setShowForm(true);
// // // //   };

// // // //   const handleDelete = async (id: string) => {
// // // //     if (!window.confirm("Delete this complaint?")) return;
// // // //     try {
// // // //       setLoading(true);
// // // //       await api.updateComplaint(id, { status: "closed" });
// // // //       setComplaints(prev => prev.filter(c => c.id !== id));
// // // //     } catch (err: any) {
// // // //       setError(err.message || "Error deleting complaint");
// // // //     } finally { setLoading(false); }
// // // //   };

// // // //   const submitForm = async (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     try {
// // // //       setLoading(true);
// // // //       if (editing) {
// // // //         const updated = await api.updateComplaint(editing.id, form);
// // // //         setComplaints(prev => prev.map(c => c.id === editing.id ? updated : c));
// // // //       } else {
// // // //         const created = await api.createComplaint(form);
// // // //         setComplaints(prev => [created, ...prev]);
// // // //       }
// // // //       setShowForm(false);
// // // //       setEditing(null);
// // // //     } catch (err: any) {
// // // //       setError(err.message || "Error saving complaint");
// // // //     } finally { setLoading(false); }
// // // //   };

// // // //   const filtered = complaints.filter(c =>
// // // //     (c.title + c.description + c.village + c.taluka).toLowerCase().includes(search.toLowerCase())
// // // //     && (statusFilter === "all" || c.status === statusFilter)
// // // //   );

// // // //   return (
// // // //     <div className="p-6 max-w-6xl mx-auto">
// // // //       <div className="flex justify-between mb-4">
// // // //         <h1 className="text-2xl font-bold">Complaints Manager</h1>
// // // //         <button onClick={openCreate} className="px-4 py-2 bg-indigo-600 text-white rounded">Add Complaint</button>
// // // //       </div>

// // // //       <div className="flex gap-2 mb-4">
// // // //         <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." className="flex-1 px-3 py-2 border rounded"/>
// // // //         <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value as any)} className="px-3 py-2 border rounded">
// // // //           <option value="all">All Status</option>
// // // //           <option value="open">Open</option>
// // // //           <option value="in_progress">In Progress</option>
// // // //           <option value="resolved">Resolved</option>
// // // //           <option value="closed">Closed</option>
// // // //         </select>
// // // //       </div>

// // // //       {error && <div className="text-red-600 mb-4">{error}</div>}

// // // //       <table className="w-full table-auto border">
// // // //         <thead className="bg-gray-50">
// // // //           <tr>
// // // //             <th className="px-4 py-2">Title</th>
// // // //             <th className="px-4 py-2">Category</th>
// // // //             <th className="px-4 py-2">Taluka</th>
// // // //             <th className="px-4 py-2">Village</th>
// // // //             <th className="px-4 py-2">Status</th>
// // // //             <th className="px-4 py-2">Created</th>
// // // //             <th className="px-4 py-2 text-right">Actions</th>
// // // //           </tr>
// // // //         </thead>
// // // //         <tbody>
// // // //           {loading && <tr><td colSpan={7} className="text-center py-6">Loading...</td></tr>}
// // // //           {!loading && filtered.length === 0 && <tr><td colSpan={7} className="text-center py-6 text-gray-500">No complaints found</td></tr>}
// // // //           {!loading && filtered.map(c => (
// // // //             <tr key={c.id} className="border-t hover:bg-gray-50">
// // // //               <td className="px-4 py-2">{c.title}</td>
// // // //               <td className="px-4 py-2">{c.category}</td>
// // // //               <td className="px-4 py-2">{c.taluka}</td>
// // // //               <td className="px-4 py-2">{c.village}</td>
// // // //               <td className="px-4 py-2">{c.status}</td>
// // // //               <td className="px-4 py-2 text-sm text-gray-500">{new Date(c.createdAt).toLocaleString()}</td>
// // // //               <td className="px-4 py-2 text-right flex gap-2 justify-end">
// // // //                 <button onClick={()=>openEdit(c)} className="px-2 py-1 border rounded">Edit</button>
// // // //                 <button onClick={()=>handleDelete(c.id)} className="px-2 py-1 border rounded text-red-600">Delete</button>
// // // //               </td>
// // // //             </tr>
// // // //           ))}
// // // //         </tbody>
// // // //       </table>

// // // //       {showForm && (
// // // //         <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
// // // //           <form onSubmit={submitForm} className="bg-white w-full max-w-lg p-6 rounded shadow">
// // // //             <h2 className="text-lg font-semibold mb-4">{editing ? "Edit Complaint" : "Create Complaint"}</h2>

// // // //             <input value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="Title" className="w-full px-3 py-2 border rounded mb-2"/>
// // // //             <input value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))} placeholder="Category" className="w-full px-3 py-2 border rounded mb-2"/>
// // // //             <input value={form.taluka} onChange={e=>setForm(f=>({...f,taluka:e.target.value}))} placeholder="Taluka" className="w-full px-3 py-2 border rounded mb-2"/>
// // // //             <input value={form.village} onChange={e=>setForm(f=>({...f,village:e.target.value}))} placeholder="Village" className="w-full px-3 py-2 border rounded mb-2"/>
// // // //             <textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} placeholder="Description" className="w-full px-3 py-2 border rounded mb-2"/>
// // // //             <input value={form.reporterName} onChange={e=>setForm(f=>({...f,reporterName:e.target.value}))} placeholder="Reporter Name" className="w-full px-3 py-2 border rounded mb-2"/>
// // // //             <input value={form.reporterPhone} onChange={e=>setForm(f=>({...f,reporterPhone:e.target.value}))} placeholder="Reporter Phone" className="w-full px-3 py-2 border rounded mb-2"/>

// // // //             <div className="flex justify-end gap-2 mt-4">
// // // //               <button type="button" onClick={()=>setShowForm(false)} className="px-4 py-2 border rounded">Cancel</button>
// // // //               <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">{editing?"Update":"Create"}</button>
// // // //             </div>
// // // //           </form>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }


// // // /// src/components/AdminComplaints.tsx
// // // "use client";

// // // import React, { useEffect, useState } from "react";
// // // import axios from "axios";

// // // interface Village {
// // //   _id: string;
// // //   name: {
// // //     en: string;
// // //     mr: string;
// // //   };
// // // }

// // // interface Taluka {
// // //   _id: string;
// // //   name: {
// // //     en: string;
// // //     mr: string;
// // //   };
// // // }

// // // interface Complaint {
// // //   _id: string;
// // //   complaintId: string;
// // //   subject: string;
// // //   status: string;
// // //   village: {
// // //     name: { en: string };
// // //   };
// // //   department: { name: string };
// // //   subDepartment: { name: string };
// // //   createdAt: string;
// // // }

// // // export default function AdminComplaints() {
// // //   const [talukas, setTalukas] = useState<Taluka[]>([]);
// // //   const [villages, setVillages] = useState<Village[]>([]);
// // //   const [complaints, setComplaints] = useState<Complaint[]>([]);

// // //   const [selectedTaluka, setSelectedTaluka] = useState("");
// // //   const [selectedVillage, setSelectedVillage] = useState("");

// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");

// // //   // ---------------- Fetch Talukas ----------------
// // //   const fetchTalukas = async () => {
// // //     try {
// // //       const res = await axios.get("http://localhost:4000/api/talukas/get-all");
// // //       setTalukas(res.data);
// // //     } catch (err: any) {
// // //       setError(err?.response?.data?.message || "Failed to load talukas");
// // //     }
// // //   };

// // //   // ---------------- Fetch Villages by Taluka ----------------
// // //   const fetchVillages = async (talukaId: string) => {
// // //     try {
// // //       const res = await axios.get(
// // //         `http://localhost:4000/api/villages/by-taluka/${talukaId}`
// // //       );
// // //       setVillages(res.data);
// // //     } catch (err: any) {
// // //       setError(err?.response?.data?.message || "Failed to load villages");
// // //     }
// // //   };

// // //   // ---------------- Fetch Complaints ----------------
// // //   const fetchComplaints = async () => {
// // //     setLoading(true);
// // //     setError("");

// // //     try {
// // //       const params: any = {};
// // //       if (selectedTaluka) params.taluka = selectedTaluka;
// // //       if (selectedVillage) params.village = selectedVillage;

// // //       const res = await axios.get(
// // //         "http://localhost:4000/api/complaints",
// // //         { params }
// // //       );

// // //       setComplaints(res.data);
// // //     } catch (err: any) {
// // //       setError(err?.response?.data?.message || "Failed to fetch complaints");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // ---------------- Effects ----------------
// // //   useEffect(() => {
// // //     fetchTalukas();
// // //   }, []);

// // //   useEffect(() => {
// // //     if (selectedTaluka) {
// // //       fetchVillages(selectedTaluka);
// // //       setSelectedVillage("");
// // //     }
// // //   }, [selectedTaluka]);

// // //   // ---------------- UI ----------------
// // //   return (
// // //     <div className="p-6">
// // //       <h1 className="text-xl font-bold mb-4">Admin – Complaints</h1>

// // //       {/* Error */}
// // //       {error && (
// // //         <p className="bg-red-100 text-red-700 p-2 rounded mb-3">{error}</p>
// // //       )}

// // //       {/* Filters */}
// // //       <div className="grid grid-cols-3 gap-4 mb-6">
// // //         {/* Taluka */}
// // //         <div>
// // //           <label className="block font-semibold mb-1">Select Taluka</label>
// // //           <select
// // //             className="border p-2 rounded w-full"
// // //             value={selectedTaluka}
// // //             onChange={(e) => setSelectedTaluka(e.target.value)}
// // //           >
// // //             <option value="">-- All Talukas --</option>
// // //             {talukas.map((t) => (
// // //               <option key={t._id} value={t._id}>
// // //                 {t.name.en}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>

// // //         {/* Village */}
// // //         <div>
// // //           <label className="block font-semibold mb-1">Select Village</label>
// // //           <select
// // //             className="border p-2 rounded w-full"
// // //             value={selectedVillage}
// // //             onChange={(e) => setSelectedVillage(e.target.value)}
// // //             disabled={!selectedTaluka}
// // //           >
// // //             <option value="">-- All Villages --</option>
// // //             {villages.map((v) => (
// // //               <option key={v._id} value={v._id}>
// // //                 {v.name.en}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>

// // //         {/* Button */}
// // //         <div className="flex items-end">
// // //           <button
// // //             onClick={fetchComplaints}
// // //             className="bg-orange-600 text-white px-4 py-2 rounded w-full hover:bg-orange-700"
// // //           >
// // //             Apply Filters
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* Loading */}
// // //       {loading && <p className="text-blue-600">Loading complaints...</p>}

// // //       {/* Complaints Table */}
// // //       <div className="border rounded-lg overflow-hidden">
// // //         <table className="w-full border-collapse">
// // //           <thead className="bg-gray-200">
// // //             <tr>
// // //               <th className="p-2 border">Complaint ID</th>
// // //               <th className="p-2 border">Subject</th>
// // //               <th className="p-2 border">Village</th>
// // //               <th className="p-2 border">Department</th>
// // //               <th className="p-2 border">Status</th>
// // //               <th className="p-2 border">Date</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             {complaints.length === 0 ? (
// // //               <tr>
// // //                 <td className="p-3 text-center text-gray-500" colSpan={6}>
// // //                   No complaints found
// // //                 </td>
// // //               </tr>
// // //             ) : (
// // //               complaints.map((c) => (
// // //                 <tr key={c._id}>
// // //                   <td className="p-2 border">{c.complaintId}</td>
// // //                   <td className="p-2 border">{c.subject}</td>
// // //                   <td className="p-2 border">{c.village?.name?.en}</td>
// // //                   <td className="p-2 border">{c.department?.name}</td>
// // //                   <td className="p-2 border capitalize">{c.status}</td>
// // //                   <td className="p-2 border">
// // //                     {new Date(c.createdAt).toLocaleDateString()}
// // //                   </td>
// // //                 </tr>
// // //               ))
// // //             )}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // interface Taluka {
// //   _id: string;
// //   name: string;
// // }

// // interface Village {
// //   _id: string;
// //   name: string;
// // }

// // interface Complaint {
// //   _id: string;
// //   complaintId: string;
// //   subject: string;
// //   status: "open" | "in-progress" | "resolved" | "closed";
// //   filedBy?: { name: string; phone: string };
// //   complainer?: { name: string; phone: string };
// //   village?: { name: string };
// //   department?: { name: string };
// //   subDepartment?: { name: string };
// //   createdAt?: string;
// // }

// // export default function AdminComplaints() {
// //   const [complaints, setComplaints] = useState<Complaint[]>([]);
// //   const [talukas, setTalukas] = useState<Taluka[]>([]);
// //   const [villages, setVillages] = useState<Village[]>([]);
// //   const [selectedTaluka, setSelectedTaluka] = useState("");
// //   const [selectedVillage, setSelectedVillage] = useState("");

// //   const token = localStorage.getItem("token"); // JWT stored in localStorage

// //   // Fetch talukas on mount
// //   useEffect(() => {
// //     fetchTalukas();
// //   }, []);

// //   // Fetch villages when taluka changes
// //   useEffect(() => {
// //     if (selectedTaluka) fetchVillages(selectedTaluka);
// //     else setVillages([]);
// //   }, [selectedTaluka]);

// //   // Fetch complaints when filters change
// //   useEffect(() => {
// //     fetchComplaints();
// //   }, [selectedTaluka, selectedVillage]);

// //   // Fetch all talukas
// //   const fetchTalukas = async () => {
// //     try {
// //       const res = await axios.get(`${import.meta.env.VITE_API_BASE}/talukas`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setTalukas(res.data);
// //     } catch (err) {
// //       console.error("fetchTalukas error:", err);
// //     }
// //   };

// //   // Fetch villages of a taluka
// //   const fetchVillages = async (talukaId: string) => {
// //     try {
// //       const res = await axios.get(`${import.meta.env.VITE_API_BASE}/villages?taluka=${talukaId}`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setVillages(res.data);
// //     } catch (err) {
// //       console.error("fetchVillages error:", err);
// //     }
// //   };

// //   // Fetch complaints with optional filters
// //   const fetchComplaints = async () => {
// //     try {
// //       const query = new URLSearchParams();
// //       if (selectedTaluka) query.append("taluka", selectedTaluka);
// //       if (selectedVillage) query.append("village", selectedVillage);

// //       const res = await axios.get(`${import.meta.env.VITE_API_BASE}/complaints?${query.toString()}`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setComplaints(res.data);
// //     } catch (err) {
// //       console.error("fetchComplaints error:", err);
// //     }
// //   };

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-2xl font-bold mb-4">Admin Complaints</h1>

// //       <div className="flex gap-4 mb-6">
// //         {/* Taluka Filter */}
// //         <div>
// //           <label className="block text-sm font-medium mb-1">Taluka</label>
// //           <select
// //             className="border border-gray-300 rounded px-3 py-2"
// //             value={selectedTaluka}
// //             onChange={(e) => setSelectedTaluka(e.target.value)}
// //           >
// //             <option value="">All Talukas</option>
// //             {Array.isArray(talukas) &&
// //               talukas.map((t) => (
// //                 <option key={t._id} value={t._id}>
// //                   {t.name}
// //                 </option>
// //               ))}
// //           </select>
// //         </div>

// //         {/* Village Filter */}
// //         <div>
// //           <label className="block text-sm font-medium mb-1">Village</label>
// //           <select
// //             className="border border-gray-300 rounded px-3 py-2"
// //             value={selectedVillage}
// //             onChange={(e) => setSelectedVillage(e.target.value)}
// //             disabled={!selectedTaluka}
// //           >
// //             <option value="">All Villages</option>
// //             {Array.isArray(villages) &&
// //               villages.map((v) => (
// //                 <option key={v._id} value={v._id}>
// //                   {v.name}
// //                 </option>
// //               ))}
// //           </select>
// //         </div>
// //       </div>

// //       {/* Complaints Table */}
// //       <div className="overflow-x-auto">
// //         <table className="min-w-full bg-white border border-gray-200 rounded">
// //           <thead className="bg-gray-100">
// //             <tr>
// //               <th className="px-4 py-2 border-b">Complaint ID</th>
// //               <th className="px-4 py-2 border-b">Subject</th>
// //               <th className="px-4 py-2 border-b">Status</th>
// //               <th className="px-4 py-2 border-b">Filed By</th>
// //               <th className="px-4 py-2 border-b">Complainer</th>
// //               <th className="px-4 py-2 border-b">Village</th>
// //               <th className="px-4 py-2 border-b">Department</th>
// //               <th className="px-4 py-2 border-b">Sub Department</th>
// //               <th className="px-4 py-2 border-b">Created At</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {Array.isArray(complaints) && complaints.length > 0 ? (
// //               complaints.map((c) => (
// //                 <tr key={c._id} className="hover:bg-gray-50">
// //                   <td className="px-4 py-2 border-b">{c.complaintId}</td>
// //                   <td className="px-4 py-2 border-b">{c.subject}</td>
// //                   <td className="px-4 py-2 border-b">{c.status}</td>
// //                   <td className="px-4 py-2 border-b">{c.filedBy?.name || "-"}</td>
// //                   <td className="px-4 py-2 border-b">{c.complainer?.name || "-"}</td>
// //                   <td className="px-4 py-2 border-b">{c.village?.name || "-"}</td>
// //                   <td className="px-4 py-2 border-b">{c.department?.name || "-"}</td>
// //                   <td className="px-4 py-2 border-b">{c.subDepartment?.name || "-"}</td>
// //                   <td className="px-4 py-2 border-b">{new Date(c.createdAt || "").toLocaleDateString()}</td>
// //                 </tr>
// //               ))
// //             ) : (
// //               <tr>
// //                 <td className="px-4 py-2 border-b text-center" colSpan={9}>
// //                   No complaints found.
// //                 </td>
// //               </tr>
// //             )}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }






// // src/components/ComplaintDashboard.tsx
// import React, { useEffect, useState } from "react";
// import API from "../lib/api";
// import TalukaCard from "@/components/ui/TalukaCard";
// import VillageCard from "@/components/ui/VillageCard";
// import ComplaintCard from "@/components/ui/ComplaintCard";
// interface Taluka { _id: string; name: string; }
// interface Village { _id: string; name: string; }
// interface User { name: string; }
// interface Complaint { _id: string; complaintId: string; subject: string; status: string; filedBy?: User; }

// const Dashboard: React.FC = () => {
//   const [talukas, setTalukas] = useState<Taluka[]>([]);
//   const [villages, setVillages] = useState<Village[]>([]);
//   const [complaints, setComplaints] = useState<Complaint[]>([]);
//   const [selectedTaluka, setSelectedTaluka] = useState<string | null>(null);
//   const [selectedVillage, setSelectedVillage] = useState<string | null>(null);

//   useEffect(() => { API.get("/talukas").then(res => setTalukas(res.data)).catch(err => console.error(err)); }, []);

//   const handleTalukaClick = (talukaId: string) => {
//     setSelectedTaluka(talukaId);
//     setSelectedVillage(null);
//     setComplaints([]);
//     API.get(`/villages/taluka/${talukaId}`).then(res => setVillages(res.data)).catch(err => console.error(err));
//   };

//   const handleVillageClick = (villageId: string) => {
//     setSelectedVillage(villageId);
//     API.get(`/complaints?village=${villageId}`).then(res => setComplaints(res.data)).catch(err => console.error(err));
//   };

//   return (
//     <div style={{ padding: 16 }}>
//       <h2>Talukas</h2>
//       <div style={{ display: "flex", flexWrap: "wrap" }}>
//         {talukas.map(t => <TalukaCard key={t._id} taluka={t} onClick={handleTalukaClick} />)}
//       </div>

//       {villages.length > 0 && (
//         <>
//           <h2>Villages</h2>
//           <div style={{ display: "flex", flexWrap: "wrap" }}>
//             {villages.map(v => <VillageCard key={v._id} village={v} onClick={handleVillageClick} />)}
//           </div>
//         </>
//       )}

//       {complaints.length > 0 && (
//         <>
//           <h2>Complaints</h2>
//           {complaints.map(c => <ComplaintCard key={c._id} complaint={c} />)}
//         </>
//       )}
//     </div>
//   );
// };

// export default Dashboard;




// This is a minimal but complete React frontend for your Complaint module
// Stack: React + Axios + Tailwind (shadcn compatible)
// Assumes auth token stored in localStorage as `token`

"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";

/* ================= TYPES ================= */
interface Complaint {
  _id: string;
  complaintId: string;
  subject: string;
  status: string;
  department?: { name: string };
  village?: { name: string };
  createdAt: string;
}

interface Department {
  _id: string;
  name: string;
}

interface Taluka {
  _id: string;
  name: string;
}

/* ================= CONFIG ================= */
const API = "http://localhost:4000/api";

/* ================= COMPONENT ================= */
const ComplaintFiltration = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [talukas, setTalukas] = useState<Taluka[]>([]);

  const [status, setStatus] = useState("");
  const [department, setDepartment] = useState("");
  const [taluka, setTaluka] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ================= LOAD DROPDOWNS ================= */
  useEffect(() => {
    axios.get(`${API}/departments`).then(res => setDepartments(res.data));
    axios.get(`${API}/talukas`).then(res => setTalukas(res.data));
  }, []);

  /* ================= FETCH COMPLAINTS ================= */
  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const params: any = {};
      if (status) params.status = status;
      if (department) params.department = department;
      if (taluka) params.taluka = taluka;

      const res = await axios.get(`${API}/complaints`, { params });
      setComplaints(res.data);
    } catch {
      setError("Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  /* ================= UI ================= */
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Complaint Filtration</h2>

      {/* FILTERS */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Status</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        {/* DEPARTMENT NAME */}
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* TALUKA NAME */}
        <select
          value={taluka}
          onChange={(e) => setTaluka(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Talukas</option>
          {talukas.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        <button
          onClick={fetchComplaints}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Apply Filters
        </button>
      </div>

      {/* STATES */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* TABLE */}
      {!loading && complaints.length === 0 && (
        <p>No complaints found</p>
      )}

      {complaints.length > 0 && (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Complaint ID</th>
              <th className="border p-2">Subject</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Village</th>
              <th className="border p-2">Created</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="border p-2">{c.complaintId}</td>
                <td className="border p-2">{c.subject}</td>
                <td className="border p-2 capitalize">{c.status}</td>
                <td className="border p-2">{c.department?.name}</td>
                <td className="border p-2">{c.village?.name}</td>
                <td className="border p-2">
                  {new Date(c.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ComplaintFiltration;
