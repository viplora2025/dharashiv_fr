import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, User, Building, MapPin, FileText, Calendar, Phone, X, MessageSquare, Paperclip, Download, Clock, Shield } from "lucide-react";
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
        open: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
        "in-progress": "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
        resolved: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
        closed: "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800",
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-[#f8f9fc] dark:bg-slate-950 w-full max-w-6xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col h-[90vh] animate-in zoom-in-95 duration-200 ring-1 ring-black/5 dark:ring-white/10">

                {/* HEADER */}
                <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-500/20">
                            {complaint.complainer?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                    {complaint.complainer?.name || "Unknown User"}
                                </h2>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wide border ${statusColors[complaint.status]}`}>
                                    {complaint.status}
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mt-1">
                                <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                                    <FileText size={10} />
                                    ID: <span className="font-mono">{complaint.complaintId}</span>
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Phone size={10} />
                                    {complaint.complainer?.phone || "N/A"}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={10} />
                                    {new Date(complaint.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:block">
                            <Select
                                value={complaint.status}
                                onValueChange={(value) => onStatusChange(value as Status)}
                            >
                                <SelectTrigger className="w-[140px] h-9 rounded-full border-slate-200 dark:border-slate-700 text-xs font-semibold focus:ring-0 bg-white dark:bg-slate-900">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    <SelectItem value="open">Pending</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="resolved">Resolved</SelectItem>
                                    <SelectItem value="closed">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <button
                            onClick={onClose}
                            className="h-9 w-9 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 transition-all hover:rotate-90"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* CONTENT AREA */}
                <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">

                    {/* Left Panel: Details */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8 space-y-6">

                        {/* Subject Card */}
                        <div className="bg-white dark:bg-slate-900 p-6 lg:p-8 rounded-3xl shadow-sm border border-slate-200/60 dark:border-slate-800">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h5 className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                                            <MessageSquare size={12} className="fill-orange-500" />
                                            Subject
                                        </h5>
                                        <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-tight">
                                            {complaint.subject || "No Subject"}
                                        </h1>
                                    </div>
                                    {complaint.specification && (
                                        <span className="shrink-0 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700">
                                            {complaint.specification}
                                        </span>
                                    )}
                                </div>
                                <div className="w-full h-px bg-slate-100 dark:bg-slate-800" />
                                <div className="prose prose-slate prose-sm dark:prose-invert max-w-none">
                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h5>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                        {complaint.description || "No description provided."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-200/60 dark:border-slate-800 flex items-start gap-4">
                                <div className="h-10 w-10 shrink-0 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                    <Building size={20} />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Department</label>
                                    <p className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5">
                                        {complaint.department?.name.en || "N/A"}
                                    </p>
                                    <p className="text-xs text-slate-500 font-medium">
                                        {complaint.department?.name.mr || ""}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-200/60 dark:border-slate-800 flex items-start gap-4">
                                <div className="h-10 w-10 shrink-0 rounded-2xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                                    <User size={20} />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Filed By</label>
                                    <p className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5">
                                        {complaint.filedBy?.name || "System"}
                                    </p>
                                    <p className="text-xs text-slate-500 font-medium">
                                        Admin / Staff
                                    </p>
                                </div>
                            </div>

                            {(complaint.taluka || complaint.village) && (
                                <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-200/60 dark:border-slate-800 flex items-start gap-4 md:col-span-2">
                                    <div className="h-10 w-10 shrink-0 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</label>
                                        <div className="flex items-center gap-3 mt-0.5">
                                            {complaint.taluka && (
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{complaint.taluka.name.en}</span>
                                                    <span className="text-[10px] text-slate-500 uppercase">Taluka</span>
                                                </div>
                                            )}
                                            {complaint.village && (
                                                <>
                                                    <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{complaint.village.name.en}</span>
                                                        <span className="text-[10px] text-slate-500 uppercase">Village</span>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Attachments */}
                        {complaint.media && complaint.media.length > 0 && (
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200/60 dark:border-slate-800">
                                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <Paperclip size={14} /> Attachments ({complaint.media.length})
                                </h5>
                                <div className="flex flex-wrap gap-3">
                                    {complaint.media.map((m, i) => (
                                        <div key={i} className="group relative w-36 aspect-[4/3] bg-slate-50 dark:bg-slate-950 rounded-xl check-pattern border border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 overflow-hidden transition-all">
                                            {/* Preview Placeholder */}
                                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-400">
                                                <FileText size={24} />
                                                <span className="text-[10px] font-bold uppercase">{m.type}</span>
                                            </div>

                                            {/* Action Overlay */}
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 backdrop-blur-sm">
                                                <a
                                                    href={m.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="px-3 py-1.5 bg-white text-black text-[10px] font-bold rounded-full hover:bg-orange-50 transition-colors"
                                                >
                                                    View
                                                </a>
                                                {m.type === "image" && (
                                                    <button
                                                        onClick={() => handleDownload(m.url)}
                                                        className="flex items-center gap-1 text-[10px] text-white/80 hover:text-white"
                                                    >
                                                        <Download size={10} /> Download
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Panel: Chat */}
                    <div className="lg:w-[450px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col z-10 shadow-[-10px_0_30px_-10px_rgba(0,0,0,0.05)]">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                            <h3 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 text-sm">
                                <MessageSquare size={16} className="text-orange-500" />
                                Communication Log
                            </h3>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/50 custom-scrollbar relative">
                            {loadingHistory && (
                                <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="loader scale-75"></span>
                                        <span className="text-xs text-slate-500 font-medium">Loading history...</span>
                                    </div>
                                </div>
                            )}

                            {!loadingHistory && complaint.history?.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
                                    <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                                        <MessageSquare size={24} className="opacity-20" />
                                    </div>
                                    <p className="text-sm">No messages yet.</p>
                                </div>
                            )}

                            {complaint.history?.map((m, i) => {
                                const isUser = m.byRole === "user";
                                return (
                                    <div key={i} className={`flex w-full ${isUser ? "justify-start" : "justify-end"}`}>
                                        <div className={`flex flex-col max-w-[85%] ${isUser ? "items-start" : "items-end"}`}>
                                            <div className="flex items-center gap-2 mb-1 px-1">
                                                <span className={`text-[10px] font-bold uppercase ${isUser ? "text-slate-500" : "text-orange-600 dark:text-orange-400"}`}>
                                                    {isUser ? "Citizen" : "Admin"}
                                                </span>
                                                <span className="text-[10px] text-slate-400">
                                                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                            <div className={`p-3.5 rounded-2xl text-sm shadow-sm break-words relative group ${isUser
                                                    ? "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-700"
                                                    : "bg-orange-500 text-white rounded-tr-none"
                                                }`}>
                                                {m.message}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={chatContainerRef} />
                        </div>

                        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex gap-2 items-end bg-slate-100 dark:bg-slate-950 p-2 rounded-2xl border border-transparent focus-within:border-orange-300 dark:focus-within:border-orange-900/50 transition-colors">
                                <textarea
                                    value={chatMessage}
                                    onChange={e => setChatMessage(e.target.value)}
                                    placeholder="Type a reply..."
                                    className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none focus:ring-0 text-sm p-2 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 resize-none custom-scrollbar"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                />
                                <Button
                                    size="icon"
                                    className={`h-10 w-10 shrink-0 rounded-xl transition-all ${chatMessage.trim()
                                            ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25"
                                            : "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                                        }`}
                                    onClick={handleSend}
                                    disabled={!chatMessage.trim()}
                                >
                                    <Send size={18} className={chatMessage.trim() ? "ml-0.5" : ""} />
                                </Button>
                            </div>
                            <p className="text-[10px] text-center text-slate-400 mt-2">
                                Press Enter to send, Shift+Enter for new line
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
