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
    onSendMessage: (message: string, file?: File) => void;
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
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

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
        if (chatMessage.trim() || selectedFile) {
            onSendMessage(chatMessage, selectedFile || undefined);
            setChatMessage("");
            setSelectedFile(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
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

    // Helper to group messages by date
    const groupedHistory = complaint.history?.reduce((acc: any, curr) => {
        const date = new Date(curr.timestamp).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
        if (!acc[date]) acc[date] = [];
        acc[date].push(curr);
        return acc;
    }, {});

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-[#f8f9fc] dark:bg-slate-950 w-full max-w-[85vw] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col h-[90vh] animate-in zoom-in-95 duration-200 ring-1 ring-black/5 dark:ring-white/10">

                {/* HEADER */}
                <div className="px-8 py-5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-5">
                        <div className="h-14 w-14 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-orange-500/20">
                            {complaint.complainer?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                                    {complaint.complainer?.name || "Unknown User"}
                                </h2>
                                <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide border ${statusColors[complaint.status]}`}>
                                    {complaint.status}
                                </span>
                            </div>
                            <div className="flex items-center gap-6 text-xs text-slate-500 font-medium mt-1.5">
                                <span className="flex items-center gap-2">
                                    <FileText size={14} className="text-slate-400" />
                                    ID: <span className="font-mono text-slate-700 dark:text-slate-300">{complaint.complaintId}</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <Phone size={14} className="text-slate-400" />
                                    {complaint.complainer?.phone || "N/A"}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Calendar size={14} className="text-slate-400" />
                                    {new Date(complaint.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:block">
                            <Select
                                value={complaint.status}
                                onValueChange={(value) => onStatusChange(value as Status)}
                            >
                                <SelectTrigger className="w-[140px] h-10 rounded-lg border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-0 bg-slate-50 dark:bg-slate-900">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl z-[200]">
                                    <SelectItem value="open">Pending</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="resolved">Resolved</SelectItem>
                                    <SelectItem value="closed">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <button
                            onClick={onClose}
                            className="h-8 w-8 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* CONTENT AREA */}
                <div className="flex flex-col lg:flex-row flex-1 overflow-hidden bg-[#f3f4f6] dark:bg-slate-950">

                    {/* Left Panel: Details */}
                    <div className="w-full lg:w-[60%] overflow-y-auto custom-scrollbar p-6 lg:p-8 space-y-6">

                        {/* Subject Card */}
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[24px] shadow-sm">
                            <div className="flex justify-between items-start mb-6 gap-6">
                                <div className="flex flex-col gap-3 flex-1">
                                    <h5 className="flex items-center gap-2 text-[10px] font-bold text-orange-500 uppercase tracking-widest">
                                        <MessageSquare size={12} className="fill-orange-500" />
                                        Complaint Subject
                                    </h5>
                                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
                                        {complaint.subject || "No Subject"}
                                    </h1>
                                </div>

                                {complaint.specification && (
                                    <span className="text-[10px] w-1/2 font-bold text-slate-400 uppercase tracking-widest text-right shrink-0 leading-relaxed pt-1">
                                        Specification: {complaint.specification}
                                    </span>
                                )}
                            </div>

                            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                Full Description
                            </h5>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                {complaint.description || "No description provided."}
                            </p>
                        </div>

                        {/* Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Department */}
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm flex items-start gap-4">
                                <div className="h-12 w-12 shrink-0 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                    <Building size={24} />
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Department</label>
                                    <p className="font-bold text-slate-900 dark:text-slate-200 text-sm leading-tight">
                                        {complaint.department?.name.en || "N/A"}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {complaint.department?.name.mr || ""}
                                    </p>
                                </div>
                            </div>

                            {/* Filed By */}
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm flex items-start gap-4">
                                <div className="h-12 w-12 shrink-0 rounded-2xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                                    <User size={24} />
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Filed By</label>
                                    <p className="font-bold text-slate-900 dark:text-slate-200 text-sm leading-tight">
                                        {complaint.filedBy?.name || "System"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Attachments */}
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[24px] shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <Paperclip size={14} /> Attachments ({complaint.media?.length || 0})
                                </h5>

                            </div>

                            {complaint.media && complaint.media.length > 0 ? (
                                <div className="flex flex-wrap gap-4">
                                    {complaint.media.map((m, i) => (
                                        <div key={i} className="group relative w-40 aspect-square rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 transition-all flex flex-col items-center justify-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
                                            <div className="h-10 w-10 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500">
                                                {m.type === 'image' ? <FileText size={20} /> : <Paperclip size={20} />}
                                            </div>
                                            <span className="text-[10px] text-slate-400 font-medium truncate w-full text-center px-3">
                                                {m.url.split('/').pop()?.substring(0, 15) || "file"}...
                                            </span>

                                            {/* Hover Overlay */}
                                            <div className="absolute inset-0 bg-white/90 dark:bg-slate-900/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                                <a
                                                    href={m.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-[10px] font-bold text-slate-900 dark:text-white hover:text-orange-500 uppercase tracking-wide"
                                                >
                                                    View
                                                </a>
                                                <button
                                                    onClick={() => handleDownload(m.url)}
                                                    className="text-[10px] font-bold text-slate-900 dark:text-white hover:text-orange-500 uppercase tracking-wide"
                                                >
                                                    Download
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 text-xs font-medium">
                                    No attachments found
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Chat */}
                    <div className="w-full lg:w-[40%] bg-white dark:bg-slate-900 flex flex-col z-10 border-l border-slate-100 dark:border-slate-800">
                        {/* Chat Header */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                                <MessageSquare size={18} className="text-orange-500 fill-orange-500" />
                                Communication Log
                            </h3>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white dark:bg-slate-900 custom-scrollbar relative">
                            {loadingHistory && (
                                <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-slate-900/80 z-20">
                                    <div className="loader"></div>
                                </div>
                            )}

                            {!loadingHistory && (!complaint.history || complaint.history.length === 0) && (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
                                    <MessageSquare size={32} className="opacity-20" />
                                    <p className="text-sm">No communication yet.</p>
                                </div>
                            )}

                            {Object.entries(groupedHistory || {}).map(([date, messages]: [string, any]) => (
                                <div key={date} className="relative">
                                    {/* Date Divider */}
                                    <div className="flex justify-center mb-6">
                                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                                            {date}
                                        </span>
                                    </div>

                                    <div className="space-y-6">
                                        {messages.map((m: any, i: number) => {
                                            const isUser = m.byRole === "user";
                                            return (
                                                <div key={i} className={`flex flex-col ${isUser ? "items-start" : "items-end"}`}>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                                                            {isUser ? "CITIZEN" : "SUPPORT ADMIN"}
                                                        </span>
                                                        <span className="text-[10px] text-slate-400">
                                                            {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>

                                                    <div className={`p-5 rounded-2xl max-w-[85%] text-sm leading-relaxed ${isUser
                                                        ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none"
                                                        : "bg-orange-500 text-white rounded-tr-none shadow-lg shadow-orange-500/20"
                                                        }`}>
                                                        {m.message}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                            <div ref={chatContainerRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 pt-0 bg-white dark:bg-slate-900">
                            <div className="border border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-slate-950 p-4 focus-within:ring-2 focus-within:ring-orange-500/20 transition-shadow">
                                <textarea
                                    value={chatMessage}
                                    onChange={e => setChatMessage(e.target.value)}
                                    placeholder="Type your reply here..."
                                    className="w-full bg-transparent border-none focus:ring-0 text-sm p-0 min-h-10 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 resize-none"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                />

                                {/* File Attachment Preview */}
                                {selectedFile && (
                                    <div className="flex items-center gap-2 mb-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg w-fit">
                                        <Paperclip size={14} className="text-slate-500" />
                                        <span className="text-xs text-slate-700 dark:text-slate-300 truncate max-w-[150px]">{selectedFile.name}</span>
                                        <button onClick={handleRemoveFile} className="text-slate-400 hover:text-red-500">
                                            <X size={14} />
                                        </button>
                                    </div>
                                )}

                                <div className="flex items-center justify-between mt-1">
                                    <div className="flex gap-4 text-slate-400">
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            onChange={handleFileSelect}
                                        />
                                        <Paperclip
                                            size={18}
                                            className="cursor-pointer hover:text-orange-500 transition-colors"
                                            onClick={() => fileInputRef.current?.click()}
                                        />
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <Button
                                            onClick={handleSend}
                                            disabled={!chatMessage.trim() && !selectedFile}
                                            className={`rounded-xl px-6 py-2 h-10 font-bold uppercase tracking-wider text-xs transition-all ${chatMessage.trim() || selectedFile
                                                ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/30"
                                                : "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                                                }`}
                                        >
                                            SEND <Send size={14} className="ml-2" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
