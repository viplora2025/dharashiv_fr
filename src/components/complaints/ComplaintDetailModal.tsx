import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, User, Building, MapPin, FileText, Calendar, Phone, X, MessageSquare, Paperclip, Download, Clock, Shield, Infinity, Info, Mic } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import AudioPlayer from "./AudioPlayer";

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
    voiceNote?: {
        url: string;
        format: string;
    };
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
        media?: string | Media | Media[];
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
    }, [complaint._id, complaint.history, loadingHistory]);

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

    const handleView = async (e: React.MouseEvent, url: string, type?: string) => {
        e.preventDefault();
        try {
            const isPdf = type === 'pdf' || url.toLowerCase().includes('.pdf');
            if (isPdf) {
                const response = await fetch(url);
                const blob = await response.blob();
                const blobUrl = window.URL.createObjectURL(
                    new Blob([blob], { type: 'application/pdf' })
                );
                window.open(blobUrl, '_blank');
            } else {
                window.open(url, '_blank');
            }
        } catch (error) {
            console.error("Error viewing file:", error);
            window.open(url, '_blank');
        }
    };

    const handleDownload = async (url: string, fileName?: string, fileType?: string) => {
        try {
            // Check if it is an image
            const isImage = fileType === 'image' || /\.(jpg|jpeg|png|gif|webp)($|\?)/i.test(url);

            if (!isImage) {
                // ✅ FINAL DOWNLOAD FUNCTION for PDFs (User Provided Fix)
                // This ensures raw files are strictly treated as PDFs preventing corruption
                const response = await fetch(url);
                const buffer = await response.arrayBuffer();

                const blob = new Blob([buffer], { type: "application/pdf" });
                const blobUrl = window.URL.createObjectURL(blob);

                // Determine filename, default to complaint.pdf if not provided
                let finalName = fileName || "complaint";
                // Ensure extension
                if (!finalName.toLowerCase().endsWith(".pdf")) {
                    finalName += ".pdf";
                }

                const link = document.createElement("a");
                link.href = blobUrl;
                link.setAttribute("download", finalName);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(blobUrl);
            } else {
                // Standard logic for Images
                const response = await fetch(url);
                const blob = await response.blob();
                const blobUrl = window.URL.createObjectURL(blob);

                // Determine filename for image
                let finalName = fileName || url.split('/').pop()?.split('?')[0] || "download.jpg";
                // Basic extension safety
                if (!finalName.match(/\.[a-z0-9]+$/i)) finalName += ".jpg";

                const link = document.createElement("a");
                link.href = blobUrl;
                link.setAttribute("download", finalName);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(blobUrl);
            }

        } catch (error) {
            console.error("Fetch download failed, trying fallback:", error);

            // Fallback: Use Cloudinary fl_attachment if applicable
            if (url.includes('/upload/') && !url.includes('fl_attachment')) {
                // Determine if it's an image
                const isImage = fileType === 'image' || url.match(/\.(jpg|jpeg|png|gif|webp)$/i);

                // If it's not an image, we assume it's a document (PDF) for safer downloading
                // This handles the case where raw URLs don't have extensions
                const isPdf = !isImage;

                // Use a generic safe name + public ID segment to ensure uniqueness but readability
                // We avoid using just the public ID because it looks cryptic
                let safeName = "complaint_document";

                // Append extension
                if (isImage) {
                    // Try to get extension from URL or default to jpg
                    const ext = url.split('.').pop()?.split('?')[0];
                    safeName += `.${ext && ext.length < 5 ? ext : 'jpg'}`;
                } else {
                    // Force PDF for non-images
                    safeName += ".pdf";
                }

                // Construct the URL with the forced filename
                const downloadUrl = url.replace('/upload/', `/upload/fl_attachment:${safeName}/`);

                window.open(downloadUrl, '_self');
            } else {
                window.open(url, '_blank');
            }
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
            <div className="bg-[#f8f9fc] dark:bg-slate-950 w-full max-w-[85vw] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col h-[90vh] animate-in zoom-in-95 duration-200 border-[10px] border-white dark:border-gray-700 relative">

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
                                    ID: <span className="text-slate-700 dark:text-slate-300">{complaint.complaintId}</span>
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

                        {complaint.voiceNote ? (
                            /* ================= Voice Note (Primary) ================= */
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm mb-6">
                                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Mic size={16} className="text-orange-500" /> Voice Complaint
                                </h5>
                                <div className="max-w-md">
                                    <AudioPlayer src={complaint.voiceNote?.url || ""} />
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* ================= Subject & Specification ================= */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Subject */}
                                    <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm flex items-start gap-4">
                                        <div className="h-12 w-12 shrink-0 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                            <MessageSquare size={24} />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                                Subject
                                            </label>
                                            <p className="font-bold text-slate-900 dark:text-slate-200 text-sm">
                                                {complaint.subject || "N/A"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specification */}
                                    <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm flex items-start gap-4">
                                        <div className="h-12 w-12 shrink-0 rounded-2xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                                Specification
                                            </label>
                                            <p className="font-bold text-slate-900 dark:text-slate-200 text-sm">
                                                {complaint.specification || "N/A"}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* ================= Description ================= */}
                                <div className="bg-white dark:bg-slate-900 p-8 rounded-[24px] shadow-sm mt-6">
                                    <h5 className="text-[10px] font-bold flex items-center text-slate-400 uppercase tracking-widest mb-3">
                                        <Info size={16} className="mr-2" /> Description
                                    </h5>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                        {complaint.description || "No description provided."}
                                    </p>
                                </div>

                                {/* ================= Voice Media Files ================= */}
                                {complaint.media?.some(m =>
                                    typeof m === "string"
                                        ? /\.(mp3|wav|ogg|m4a)$/i.test(m)
                                        : m.type === "audio"
                                ) && (
                                        <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm mt-6">
                                            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Mic size={16} className="text-orange-500" /> Voice Complaint
                                            </h5>

                                            <div className="grid gap-3">
                                                {complaint.media
                                                    .filter(m =>
                                                        typeof m === "string"
                                                            ? /\.(mp3|wav|ogg|m4a)$/i.test(m)
                                                            : m.type === "audio"
                                                    )
                                                    .map((m, i) => {
                                                        const url = typeof m === "string" ? m : m.url;
                                                        return (
                                                            <div
                                                                key={i}
                                                                className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl flex items-center gap-4"
                                                            >
                                                                <div className="h-10 w-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                                                    <Mic size={20} />
                                                                </div>
                                                                <audio controls className="w-full h-8">
                                                                    <source src={url} />
                                                                </audio>
                                                            </div>
                                                        );
                                                    })}
                                            </div>
                                        </div>
                                    )}

                                {/* ================= Department & Filed By ================= */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                    {/* Department */}
                                    <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                            <Building size={24} />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                Department
                                            </label>
                                            <p className="font-bold text-sm">
                                                {complaint.department?.name?.en || "N/A"}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {complaint.department?.name?.mr || ""}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Filed By */}
                                    <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
                                            <User size={24} />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                Filed By
                                            </label>
                                            <p className="font-bold text-sm">
                                                {complaint.filedBy?.name || "System"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}


                        {/* Audio Player (Voice Note) */}


                        {/* Attachments */}
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[24px] shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <Paperclip size={14} /> Attachments
                                </h5>
                            </div>

                            {(() => {
                                // Filter out audio from initial media as it's shown in Voice Complaint section
                                const initialMedia = (complaint.media || []).filter(m => {
                                    if (typeof m === 'string') {
                                        return !/\.(mp3|wav|ogg|m4a)$/i.test(m);
                                    }
                                    return m.type !== 'audio';
                                });

                                const chatMedia = complaint.history?.flatMap(h => {
                                    if (!h.media) return [];
                                    return Array.isArray(h.media) ? h.media : [h.media];
                                }) || [];

                                const allMedia = [...initialMedia, ...chatMedia];

                                return allMedia.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {allMedia.map((m: any, i) => {
                                            const url = typeof m === 'string' ? m : m.url;
                                            const type = typeof m === 'string' ? 'image' : m.type || 'file'; // Fallback type

                                            return (
                                                <div key={i} className="group relative aspect-square rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 transition-all flex flex-col items-center justify-center gap-2 bg-slate-50/50 dark:bg-slate-950/50 overflow-hidden">

                                                    {['image', 'jpg', 'png', 'jpeg', 'gif'].some(t => type.includes(t)) ? (
                                                        <img src={url} alt="attachment" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                                    ) : (
                                                        <div className="h-10 w-10 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500">
                                                            <FileText size={20} />
                                                        </div>
                                                    )}

                                                    {/* File Name Overlay (for non-images or on hover) */}
                                                    <div className={`absolute bottom-0 left-0 right-0 p-2 bg-white/90 dark:bg-black/80 backdrop-blur-sm transition-transform ${['image', 'jpg', 'png'].some(t => type.includes(t)) ? 'translate-y-full group-hover:translate-y-0' : ''}`}>
                                                        <p className="text-[9px] font-bold text-center truncate px-1">
                                                            {url.split('/').pop()?.substring(0, 15)}...
                                                        </p>
                                                    </div>

                                                    {/* Actions Overlay */}
                                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                                                        <a
                                                            href={url}
                                                            onClick={(e) => handleView(e, url, type)}
                                                            className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-full text-[10px] font-bold text-white uppercase tracking-wide backdrop-blur-md transition-colors cursor-pointer"
                                                        >
                                                            View
                                                        </a>
                                                        <a
                                                            href={url}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                // Extract filename
                                                                let fileName = url.split('/').pop()?.split('?')[0];
                                                                if (fileName && fileName.length > 20) fileName = fileName.substring(0, 20); // shortened for display logic but here we want full name if possible? 
                                                                // Actually for download keep full name but sanitized
                                                                fileName = url.split('/').pop()?.split('?')[0] || "download";
                                                                handleDownload(url, fileName, type);
                                                            }}
                                                            className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 rounded-full text-[10px] font-bold text-white uppercase tracking-wide shadow-lg shadow-orange-500/20 transition-colors flex items-center gap-1 cursor-pointer"
                                                        >
                                                            <Download size={10} /> Save
                                                        </a>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 text-xs font-medium">
                                        No attachments found
                                    </div>
                                );
                            })()}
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
                                                <div key={i} className={`flex flex-col mb-4 ${isUser ? "items-start" : "items-end"}`}>
                                                    <div className={`relative px-4 py-2 rounded-2xl max-w-[80%] text-sm shadow-sm ${isUser
                                                        ? "bg-white text-gray-800 rounded-bl-none border border-gray-200 dark:bg-slate-800 dark:text-gray-100 dark:border-slate-700"
                                                        : "bg-orange-100 text-gray-900 rounded-br-none dark:bg-orange-600 dark:text-white"
                                                        }`}>

                                                        {m.media && (Array.isArray(m.media) ? m.media : [m.media]).map((mediaItem: any, idx: number) => (
                                                            <div key={idx} className="mb-2 -mx-2 -mt-2 group relative">
                                                                {typeof mediaItem === 'string' ? (
                                                                    <div className="relative">
                                                                        <img src={mediaItem} alt="attachment" className="rounded-lg w-full h-auto object-cover max-h-[250px]" />
                                                                        <a href={mediaItem} onClick={(e) => {
                                                                            e.preventDefault();
                                                                            const fileName = mediaItem.split('/').pop()?.split('?')[0] || "download";
                                                                            handleDownload(mediaItem, fileName, 'image');
                                                                        }} className="absolute bottom-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">
                                                                            <Download size={14} />
                                                                        </a>
                                                                    </div>
                                                                ) : mediaItem?.url ? (
                                                                    mediaItem.type === 'image' ? (
                                                                        <div className="relative">
                                                                            <img src={mediaItem.url} alt="attachment" className="rounded-lg w-full h-auto object-cover max-h-[250px]" />
                                                                            <a href={mediaItem.url} onClick={(e) => {
                                                                                e.preventDefault();
                                                                                const fileName = mediaItem.url.split('/').pop()?.split('?')[0] || "download";
                                                                                handleDownload(mediaItem.url, fileName, 'image');
                                                                            }} className="absolute bottom-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">
                                                                                <Download size={14} />
                                                                            </a>
                                                                        </div>
                                                                    ) : (
                                                                        <div className="flex items-center gap-2 mx-2 mt-2">
                                                                            <a
                                                                                href={mediaItem.url}
                                                                                onClick={(e) => handleView(e, mediaItem.url, mediaItem.type)}
                                                                                className="flex-1 flex items-center gap-3 bg-black/5 dark:bg-white/10 p-3 rounded-lg hover:bg-black/10 transition-colors cursor-pointer"
                                                                            >
                                                                                <div className="bg-orange-500 rounded-full p-2 text-white">
                                                                                    <FileText size={16} />
                                                                                </div>
                                                                                <span className="underline text-xs font-bold truncate max-w-[170px]">View Attachment</span>
                                                                            </a>
                                                                            <a
                                                                                href={mediaItem.url}
                                                                                onClick={(e) => {
                                                                                    e.preventDefault();
                                                                                    const fileName = mediaItem.url.split('/').pop()?.split('?')[0] || "download";
                                                                                    handleDownload(mediaItem.url, fileName, mediaItem.type || 'file');
                                                                                }}
                                                                                className="p-3 bg-black/5 dark:bg-white/10 rounded-lg hover:bg-black/10 transition-colors text-gray-500 dark:text-gray-300 cursor-pointer"
                                                                                title="Download"
                                                                            >
                                                                                <Download size={18} />
                                                                            </a>
                                                                        </div>
                                                                    )
                                                                ) : null}
                                                            </div>
                                                        ))}

                                                        <p className="leading-relaxed whitespace-pre-wrap break-words min-w-[120px]">
                                                            {m.message}
                                                        </p>

                                                        <div className={`flex items-center justify-end gap-1 mt-1 select-none ${isUser ? "text-gray-400 dark:text-gray-500" : "text-gray-500 dark:text-orange-100/70"}`}>
                                                            <span className="text-[10px] font-medium">
                                                                {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                            </span>
                                                        </div>

                                                        {/* Optional Tail Effect */}
                                                        {isUser ? (
                                                            <svg className="absolute bottom-0 -left-2 w-4 h-4 text-white dark:text-slate-800 fill-current -z-10" viewBox="0 0 20 20">
                                                                <path d="M20 20 L0 20 L20 0 Z" />
                                                            </svg>
                                                        ) : (
                                                            <svg className="absolute bottom-0 -right-2 w-4 h-4 text-orange-100 dark:text-orange-600 fill-current -z-10" viewBox="0 0 20 20" style={{ transform: "scaleX(-1)" }}>
                                                                <path d="M20 20 L0 20 L20 0 Z" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider px-1">
                                                        {isUser ? "Citizen" : m.byRole}
                                                    </span>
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
