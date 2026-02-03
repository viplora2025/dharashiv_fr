
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

/* ================= TYPES ================= */

export type Status = "open" | "in-progress" | "resolved" | "closed";

export interface NameMultiLang {
    en: string;
    mr?: string;
}

export interface User {
    _id: string;
    appUserId: string;
    name: string;
    phone: string;
    taluka?: NameMultiLang;
}

export interface Taluka {
    _id: string;
    name: NameMultiLang;
}

export interface Department {
    _id?: string;
    name: NameMultiLang;
}

export interface Village {
    _id: string;
    name: NameMultiLang;
}

export interface Media {
    type: "image" | "video" | "pdf" | "audio";
    url: string;
}

export interface Complaint {
    _id: string;
    complaintId: string;
    subject: string;
    specification: string;
    description: string;
    status: Status;
    createdAt: string;
    complainer?: {
        _id: string;
        complainerId?: string;
        name: string;
        phone?: string;
        taluka?: {
            name: NameMultiLang;
        };
        village?: {
            name: NameMultiLang;
        };
    } | null;
    filedBy?: User;
    taluka?: Taluka | null;
    village?: Village | null;
    department?: Department | null;
    media?: Media[];
    history?: {
        message: string;
        timestamp: string;
        byRole: "user" | "admin" | "superadmin";
    }[];
}

/* ================= COMPONENT PROPS ================= */

interface ComplaintDetailModalProps {
    complaint: Complaint;
    onClose: () => void;
    onStatusChange: (status: Status) => void;
    onSendMessage: (message: string) => void;
    loadingHistory: boolean;
}

/* ================= COMPONENT ================= */

export const ComplaintDetailModal: React.FC<ComplaintDetailModalProps> = ({
    complaint,
    onClose,
    onStatusChange,
    onSendMessage,
    loadingHistory,
}) => {
    const [chatMessage, setChatMessage] = useState("");
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Use scrollTop to prevent whole page scrolling/jumping
    const scrollToBottom = () => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTo({
                top: chatContainerRef.current.scrollHeight,
                behavior: "smooth"
            });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [complaint.history, loadingHistory]);

    const handleSend = () => {
        if (chatMessage.trim()) {
            onSendMessage(chatMessage);
            setChatMessage("");
        }
    };

    const handleDownload = async (url: string) => {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            // Extract filename from URL or default
            const filename = url.substring(url.lastIndexOf('/') + 1) || "complaint_image.jpg";
            link.setAttribute("download", filename);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Download failed:", error);
            // Fallback method
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "complaint_image.jpg");
            link.target = "_blank";
            document.body.appendChild(link);
            link.click();
            link.remove();
        }
    };

    const statusColors: Record<Status, string> = {
        open: "bg-amber-100 text-black border-amber-300 dark:bg-amber-900/40 dark:text-white dark:border-amber-700",
        "in-progress": "bg-blue-100 text-black border-blue-300 dark:bg-blue-900/40 dark:text-white dark:border-blue-700",
        resolved: "bg-emerald-100 text-black border-emerald-300 dark:bg-emerald-900/40 dark:text-white dark:border-emerald-700",
        closed: "bg-rose-100 text-black border-rose-300 dark:bg-rose-900/40 dark:text-white dark:border-rose-700",
    };

    const statusIconColors: Record<Status, string> = {
        open: "text-amber-800 dark:text-amber-300",
        "in-progress": "text-blue-800 dark:text-blue-300",
        resolved: "text-emerald-800 dark:text-emerald-300",
        closed: "text-rose-700 dark:text-rose-300",
    };

    return (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
            <div className="bg-white/95 dark:bg-slate-900/50 backdrop-blur-2xl w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">

                {/* HEADER */}
                <div className="flex justify-between items-center p-6 pb-2 bg-orange-500 dark:bg-slate-800 border-b dark:border-white/5">
                    <div>
                        <div className="flex items-center gap-4">
                            <h3 className="text-xl font-bold text-white">{complaint.complainer?.name}</h3>
                            <p className="font-semibold text-white text-s font-mono mt-1 opacity-80">Phone: {complaint.complainer?.phone ?? "-"}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="text-orange-100 text-xs font-mono mt-1 opacity-80">ID: {complaint.complaintId}</p>
                            <p className="text-orange-100 text-xs font-mono mt-1 opacity-80">Date: {new Date(complaint.createdAt).toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="mt-1">
                            <Select
                                value={complaint.status}
                                onValueChange={(value) => onStatusChange(value as Status)}
                            >
                                <SelectTrigger
                                    className={`w-[140px] h-8 rounded-full border-0 text-xs font-bold focus:ring-0 ${statusColors[complaint.status]} [&>svg]:opacity-100 [&>svg]:text-${statusIconColors[complaint.status].split(' ')[0].split('-')[1]}-800 dark:[&>svg]:text-${statusIconColors[complaint.status].split(' ')[1].split('-')[1]}-300`}
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-white dark:bg-slate-800 w-[140px] mt-[2px] border-none shadow-xl rounded-2xl overflow-hidden">
                                    <SelectItem value="open" className="font-bold text-black focus:bg-orange-50 focus:text-black dark:focus:bg-white/10 dark:text-white dark:focus:text-white cursor-pointer rounded-lg m-1">Pending</SelectItem>
                                    <SelectItem value="in-progress" className="font-bold text-black focus:bg-orange-50 focus:text-black dark:focus:bg-white/10 dark:text-white dark:focus:text-white cursor-pointer rounded-lg m-1">In Progress</SelectItem>
                                    <SelectItem value="resolved" className="font-bold text-black focus:bg-orange-50 focus:text-black dark:focus:bg-white/10 dark:text-white dark:focus:text-white cursor-pointer rounded-lg m-1">Resolved</SelectItem>
                                    <SelectItem value="closed" className="font-bold text-black focus:bg-orange-50 focus:text-black dark:focus:bg-white/10 dark:text-white dark:focus:text-white cursor-pointer rounded-lg m-1">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <button
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                            onClick={onClose}
                        >
                            ✕
                        </button>
                    </div>
                </div>

                <div className="p-8 overflow-y-auto custom-scrollbar bg-gray-50 dark:bg-slate-900/50">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

                        {/* LEFT COL: DATA */}
                        <div className="lg:col-span-3 space-y-6">
                            {/* INFO GRID */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-slate-800 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Filed By</label>
                                    <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                                        {complaint.filedBy?.name ?? "-"}                      </p>
                                </div>

                                <div className="bg-white dark:bg-slate-800 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Department</label>
                                    <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                                        {complaint.department?.name.en ?? "-"}
                                        <span className="opacity-50 text-[10px] ml-1">({complaint.department?.name.mr ?? ""})</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                {/* Subject */}
                                <div className="bg-white dark:bg-slate-800 w-1/2 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Subject</label>
                                    <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                                        {complaint.subject ?? "-"}                      </p>
                                </div>

                                {/* specification */}
                                <div className="bg-white dark:bg-slate-800 w-1/2 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Specification</label>
                                    <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                                        {complaint.specification ?? "-"}</p>
                                </div>
                            </div>

                            {/* DESCRIPTION */}
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-[25px] shadow-sm border border-orange-200 dark:border-white/5">
                                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider mb-2 block">Description</label>
                                <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">{complaint.description}</p>
                            </div>

                            {/* MEDIA */}
                            {complaint.media && complaint.media.length > 0 && (
                                <div className="bg-white dark:bg-slate-800 p-6 rounded-[25px] shadow-sm border border-orange-200 dark:border-white/5">
                                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider mb-3 block">Attachments</label>
                                    <div className="flex flex-wrap gap-4">
                                        {complaint.media.map((m, i) => (
                                            <div key={i} className="group relative bg-gray-50 dark:bg-slate-900/50 p-3 rounded-2xl border border-gray-100 dark:border-white/10 flex flex-col items-center gap-2 w-32">
                                                <div className="h-10 w-10 bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center font-bold text-[10px] uppercase">
                                                    {m.type}
                                                </div>
                                                <a href={m.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-600 text-xs font-bold underline decoration-2 decoration-blue-200 dark:decoration-blue-800">
                                                    Open File
                                                </a>
                                                {m.type === "image" && (
                                                    <button
                                                        onClick={() => handleDownload(m.url)}
                                                        className="text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                                    >
                                                        Download
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* RIGHT COL: CHAT */}
                        <div className="lg:col-span-2 flex flex-col h-[500px] bg-white dark:bg-slate-800 rounded-[25px] shadow-sm border border-orange-200 dark:border-white/5 overflow-hidden">
                            <div className="p-4 border-b dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                                <h3 className="font-bold text-gray-800 dark:text-white">Communication Log</h3>
                            </div>

                            <div
                                ref={chatContainerRef}
                                className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-gray-50/30 dark:bg-transparent custom-scrollbar"
                            >
                                {loadingHistory && (
                                    <div className="flex justify-center p-4"><span className="loader"></span></div>
                                )}

                                {complaint.history?.map((m, i) => (
                                    <div key={i} className={`flex flex-col ${m.byRole === "user" ? "items-start" : "items-end"}`}>
                                        <span className="text-[10px] font-bold uppercase opacity-60 mb-1">
                                            {m.byRole === "user" ? "👤 Complainer" : "🛠 Admin"}
                                        </span>
                                        <div className={`p-2 rounded-lg max-w-xs break-words shadow-sm ${m.byRole === "user"
                                            ? "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                                            : "bg-orange-500 text-white"
                                            }`}>
                                            <div className="text-[9px] opacity-70 mb-1">{new Date(m.timestamp).toLocaleString()}</div>
                                            <div className="text-sm">{m.message}</div>
                                        </div>
                                    </div>
                                ))}
                                {!loadingHistory && complaint.history?.length === 0 && (
                                    <div className="text-center text-gray-400 text-xs py-10">No messages yet.</div>
                                )}
                            </div>

                            <div className="p-3 border-t dark:border-white/5 bg-white dark:bg-slate-800">
                                <div className="flex gap-2 w-full items-center">
                                    <input
                                        value={chatMessage}
                                        onChange={e => setChatMessage(e.target.value)}
                                        placeholder="Type a reply..."
                                        className="flex-1 min-w-0 bg-gray-100 text-black dark:bg-slate-900/50 border-transparent focus:bg-white focus:border-orange-500 dark:focus:border-orange-500 rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all dark:text-white dark:placeholder-gray-500"
                                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    />
                                    <Button
                                        variant={"defaultOrange"}
                                        size="icon"
                                        className="h-11 w-11 shrink-0 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-md dark:shadow-none flex items-center justify-center"
                                        onClick={handleSend}
                                        disabled={!chatMessage.trim()}
                                    >
                                        <Send size={20} />
                                    </Button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div >
    );
};
