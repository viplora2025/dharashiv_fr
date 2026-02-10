"use client";

import React, { useState, useEffect } from 'react';
import {
    Megaphone,
    Search,
    Calendar,
    Bell,
    MapPin,
    Clock,
    Plus,
    Edit2,
    Trash2,
    X,
    Upload,
    Loader2,
    Users,
    Flag,
    AlertCircle,
    Eye,
} from 'lucide-react';
import { Button } from "@/components/ui/button";

import api from "@/utils/axiosAuth";

// --- Types ---
interface Announcement {
    _id: string;
    announcementId: string;
    title: string;
    message: string;
    eventDate: string;
    eventTime: string;
    location: string;
    type: 'Meeting' | 'Sabha' | 'Inauguration' | 'Public Notice' | 'Other';
    imageUrl: string | null;
    status: 'Draft' | 'Published';
    createdAt: string;
    createdBy: { name?: string } | string;
}

type AnnouncementType = 'Meeting' | 'Sabha' | 'Inauguration' | 'Public Notice' | 'Other';

const ANNOUNCEMENT_TYPES: AnnouncementType[] = ['Meeting', 'Sabha', 'Inauguration', 'Public Notice', 'Other'];

const Anouncements = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeSearchTerm, setActiveSearchTerm] = useState('');
    const [filterType, setFilterType] = useState<string>('all');

    // Modal States
    const [showModal, setShowModal] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        message: '',
        eventDate: '',
        eventTime: '',
        location: '',
        type: 'Meeting' as AnnouncementType,
        status: 'Published' as 'Draft' | 'Published',
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // Check user role
    const storedAdmin = typeof window !== 'undefined' ? localStorage.getItem('admin') : null;
    let userRole = 'staff';
    try {
        userRole = storedAdmin ? JSON.parse(storedAdmin).role : 'staff';
    } catch (e) {
        userRole = 'staff';
    }
    const isAdmin = userRole === 'superadmin' || userRole === 'admin';

    // Fetch Announcements
    const fetchAnnouncements = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.get('/announcements');
            setAnnouncements(response.data.data || []);
        } catch (err: any) {
            console.error('Fetch error:', err);
            setError(err.response?.data?.message || 'Failed to fetch announcements');
            setAnnouncements([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    // Filter Logic
    const filteredAnnouncements = announcements.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
            item.message.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
            (item.location || '').toLowerCase().includes(activeSearchTerm.toLowerCase());
        const matchesType = filterType === 'all' || item.type === filterType;
        return matchesSearch && matchesType;
    });

    // Helper for Type Badge
    const getTypeBadge = (type: string) => {
        switch (type) {
            case 'Meeting': return 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300';
            case 'Sabha': return 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300';
            case 'Inauguration': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300';
            case 'Public Notice': return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300';
            default: return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300';
        }
    };

    // Reset Form
    const resetForm = () => {
        setFormData({
            title: '',
            message: '',
            eventDate: '',
            eventTime: '',
            location: '',
            type: 'Meeting',
            status: 'Published',
        });
        setImageFile(null);
        setImagePreview(null);
        setEditingAnnouncement(null);
    };

    // Open Modal
    const openModal = (announcement?: Announcement) => {
        if (announcement) {
            setEditingAnnouncement(announcement);
            setFormData({
                title: announcement.title,
                message: announcement.message,
                eventDate: announcement.eventDate?.split('T')[0] || '',
                eventTime: announcement.eventTime || '',
                location: announcement.location || '',
                type: announcement.type,
                status: announcement.status,
            });
            setImagePreview(announcement.imageUrl);
        } else {
            resetForm();
        }
        setShowModal(true);
    };

    // Handle Image Change
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Submit (Create/Update)
    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('message', formData.message);
            data.append('eventDate', formData.eventDate);
            data.append('eventTime', formData.eventTime);
            data.append('location', formData.location);
            data.append('type', formData.type);
            data.append('status', formData.status);
            if (imageFile) {
                data.append('image', imageFile);
            }

            if (editingAnnouncement) {
                await api.put(`/announcements/${editingAnnouncement._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Announcement updated successfully!');
            } else {
                await api.post('/announcements', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Announcement created successfully!');
            }

            setShowModal(false);
            resetForm();
            fetchAnnouncements();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to save announcement');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Delete Announcement
    const handleDelete = async () => {
        if (!selectedAnnouncement) return;
        setIsSubmitting(true);
        try {
            await api.delete(`/announcements/${selectedAnnouncement._id}`);
            alert('Announcement deleted successfully!');
            setIsDeleteDialogOpen(false);
            setSelectedAnnouncement(null);
            fetchAnnouncements();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to delete announcement');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500">
            {/* ================= HEADER ================= */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 p-6 rounded-3xl bg-white border border-orange-50 shadow-sm border-gray-100 dark:border-gray-100/10 dark:bg-slate-900/70 dark:backdrop-blur-xl dark:shadow-[0_0_35px_rgba(0,0,0,.6)]">
                <div>
                    <h1 className="text-xl md:text-2xl font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2 md:gap-3">
                        <Megaphone className="h-6 w-6 md:h-7 md:w-7 text-orange-500" />
                        Announcements
                    </h1>
                    <p className="text-xs md:text-sm font-medium text-gray-400 dark:text-gray-300">
                        Stay updated with the latest news and events
                    </p>
                </div>

                {/* Search + Filter + Add */}
                <div className="flex flex-wrap justify-end items-center gap-2 w-full md:w-auto">
                    {/* Search Bar */}

                    {/* Filter Dropdown */}
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="h-10 md:h-12 px-3 md:px-4 rounded-2xl border border-gray-300 bg-white text-gray-700 font-medium focus:border-orange-500 focus:outline-none dark:bg-blue-900/60 dark:text-white dark:border-white/10 text-sm"
                    >
                        <option value="all">All Types</option>
                        {ANNOUNCEMENT_TYPES.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>



                    <div className="relative flex-1 md:flex-none md:w-64">
                        <input
                            type="text"
                            placeholder="Search announcements..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-10 md:h-12 w-full pl-10 pr-10 text-black rounded-2xl border border-gray-300 bg-white focus:border-orange-500 focus:outline-none dark:bg-blue-900/60 dark:text-white dark:border-white/10 text-sm"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300" size={16} />
                        {searchTerm && (
                            <button
                                onClick={() => { setSearchTerm(''); setActiveSearchTerm(''); }}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    {/* Search Button */}
                    <Button
                        variant="defaultOrange"
                        className="rounded-[18px] px-4 md:px-6 h-10 md:h-12 flex gap-2 font-bold bg-orange-400 hover:bg-orange-400 text-white active:scale-95 dark:bg-blue-900/60 dark:text-white text-sm"
                        onClick={() => setActiveSearchTerm(searchTerm)}
                    >
                        <Search size={16} className="md:hidden" />
                        <span className="hidden md:inline">Search</span>
                    </Button>


                    {/* Add Button */}
                    {isAdmin && (
                        <Button
                            variant="defaultOrange"
                            className="rounded-[18px] px-4 md:px-6 h-10 md:h-12 flex gap-2 font-bold bg-orange-400 hover:bg-orange-400 text-white active:scale-95 dark:bg-blue-900/60 dark:text-white text-sm"
                            onClick={() => openModal()}
                        >
                            <Plus size={18} />
                            <span className="hidden sm:inline font-bold">Add Announcement</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <p className="text-red-700 dark:text-red-300 font-medium">{error}</p>
                    <Button variant="outline" size="sm" onClick={fetchAnnouncements} className="ml-auto">
                        Retry
                    </Button>
                </div>
            )}

            {/* ================= CARDS GRID ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading ? (
                    // Skeleton Loading
                    [...Array(8)].map((_, i) => (
                        <div key={i} className="h-[400px] rounded-[2rem] bg-white dark:bg-slate-900/60 border border-white/20 p-6 flex flex-col gap-4 animate-pulse">
                            <div className="flex justify-between">
                                <div className="h-6 w-20 bg-gray-100 dark:bg-slate-800 rounded-full" />
                                <div className="h-6 w-16 bg-gray-100 dark:bg-slate-800 rounded-full" />
                            </div>
                            <div className="h-8 w-3/4 bg-gray-100 dark:bg-slate-800 rounded-xl mt-2" />
                            <div className="h-20 w-full bg-gray-100 dark:bg-slate-800 rounded-xl" />
                            <div className="mt-auto flex gap-3">
                                <div className="h-10 w-full bg-gray-100 dark:bg-slate-800 rounded-xl" />
                            </div>
                        </div>
                    ))
                ) : filteredAnnouncements.length > 0 ? (
                    filteredAnnouncements.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white dark:bg-slate-900/60 rounded-[2rem] p-6 shadow-sm border border-orange-50 dark:border-white/5 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
                        >
                            {/* Decorative Blob */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none transition-opacity opacity-50 group-hover:opacity-100" />

                            <div>
                                {/* Header: Type & Status */}
                                <div className="flex justify-between items-start mb-5">
                                    <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${getTypeBadge(item.type)}`}>
                                        {item.type}
                                    </span>
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${item.status === 'Published'
                                        ? 'border-green-200 text-green-700 bg-green-50 dark:border-green-900/30 dark:bg-green-900/20 dark:text-green-400'
                                        : 'border-gray-200 text-gray-600 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50 dark:text-gray-400'
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2 leading-tight line-clamp-2 group-hover:text-orange-500 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-6 font-medium leading-relaxed">
                                    {item.message}
                                </p>

                                {/* Meta Data */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-2.5 text-xs font-bold text-gray-400 dark:text-gray-500">
                                        <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-white/5 flex items-center justify-center text-orange-500">
                                            <Calendar size={14} />
                                        </div>
                                        <span>
                                            {new Date(item.eventDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </span>
                                        {item.eventTime && (
                                            <>
                                                <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700" />
                                                <span>{item.eventTime}</span>
                                            </>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2.5 text-xs font-bold text-gray-400 dark:text-gray-500">
                                        <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-white/5 flex items-center justify-center text-orange-500">
                                            <MapPin size={14} />
                                        </div>
                                        <span className="truncate max-w-[200px]">{item.location || 'No location specified'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-5 border-t border-gray-100 dark:border-white/5 flex items-center justify-between gap-3">
                                <Button
                                    variant="outline"
                                    className="flex-1 rounded-xl border-orange-600 text-xs font-bold h-11 border-orange-100 text-orange-600 hover:bg-orange-50 hover:text-orange-700 dark:border-white/10 dark:text-white dark:hover:bg-white/5 bg-transparent"
                                    onClick={() => { setSelectedAnnouncement(item); setIsViewModalOpen(true); }}
                                >
                                    <Eye size={16} className="mr-2" /> View Details
                                </Button>

                                {isAdmin && (
                                    <div className="flex gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-11 w-11 text-blue-400 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/10 rounded-xl transition-colors"
                                            onClick={() => openModal(item)}
                                        >
                                            <Edit2 size={18} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-11 w-11 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 rounded-xl transition-colors"
                                            onClick={() => { setSelectedAnnouncement(item); setIsDeleteDialogOpen(true); }}
                                        >
                                            <Trash2 size={18} />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    // Empty State
                    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center bg-white dark:bg-slate-900/60 rounded-[2.5rem] border border-dashed border-gray-200 dark:border-gray-800">
                        <div className="bg-orange-50 dark:bg-orange-900/20 p-8 rounded-full mb-6 relative">
                            <div className="absolute inset-0 bg-orange-400/20 rounded-full animate-ping" />
                            <Megaphone className="h-12 w-12 text-orange-500 relative z-10" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3">No Announcements Found</h3>
                        <p className="text-gray-400 max-w-sm mx-auto mb-8 font-medium">
                            We couldn't find any announcements matching your search filters. Try specific keywords or create a new one!
                        </p>
                        {(activeSearchTerm || filterType !== 'all') && (
                            <Button
                                variant="outline"
                                className="rounded-xl h-12 px-8 font-bold border-gray-200 dark:border-gray-700"
                                onClick={() => { setSearchTerm(''); setActiveSearchTerm(''); setFilterType('all'); }}
                            >
                                Clear Search & Filters
                            </Button>
                        )}
                    </div>
                )}
            </div>

            {/* ================= CREATE/EDIT MODAL ================= */}
            {showModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
                            <button
                                className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
                                onClick={() => { setShowModal(false); resetForm(); }}
                            >
                                <X size={18} />
                            </button>

                            <div className="p-8 pb-0">
                                <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                                    {editingAnnouncement ? 'Update Announcement' : 'New Announcement'}
                                </h2>
                                <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                                    {editingAnnouncement ? 'Edit announcement details' : 'Create a new public announcement'}
                                </p>
                            </div>

                            <div className="p-8 space-y-5">
                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Title</label>
                                    <input
                                        placeholder="Announcement title"
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Message</label>
                                    <textarea
                                        placeholder="Detailed message..."
                                        rows={4}
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-medium text-sm italic resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Event Date</label>
                                        <input
                                            type="date"
                                            className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                            value={formData.eventDate}
                                            onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Event Time</label>
                                        <input
                                            type="time"
                                            className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                            value={formData.eventTime}
                                            onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Location</label>
                                    <input
                                        placeholder="Event location"
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Type</label>
                                        <select
                                            className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none text-xs"
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value as AnnouncementType })}
                                        >
                                            {ANNOUNCEMENT_TYPES.map((type) => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Status</label>
                                        <select
                                            className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none text-xs"
                                            value={formData.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Draft' | 'Published' })}
                                        >
                                            <option value="Published">Published</option>
                                            <option value="Draft">Draft</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Image Upload */}
                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Image (Optional)</label>
                                    <label className="cursor-pointer block">
                                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:border-orange-500 transition-colors bg-slate-50 dark:bg-slate-800/50">
                                            {imagePreview ? (
                                                <div className="relative w-full">
                                                    <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-xl" />
                                                    <button
                                                        type="button"
                                                        onClick={(e) => { e.preventDefault(); setImageFile(null); setImagePreview(null); }}
                                                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload className="h-8 w-8 text-gray-400" />
                                                    <span className="text-sm text-gray-500 dark:text-gray-400">Click to upload image</span>
                                                </>
                                            )}
                                        </div>
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                    </label>
                                </div>

                                <Button
                                    className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin mr-2" size={20} /> : null}
                                    {editingAnnouncement ? "SAVE CHANGES" : "CREATE ANNOUNCEMENT"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ================= VIEW MODAL ================= */}
            {isViewModalOpen && selectedAnnouncement && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
                        {/* Close Icon (Top Right) */}
                        <button
                            className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
                            onClick={() => { setIsViewModalOpen(false); setSelectedAnnouncement(null); }}
                        >
                            <X size={18} />
                        </button>

                        {/* Image Section */}
                        {selectedAnnouncement.imageUrl ? (
                            <div className="w-full h-56 relative bg-gray-100 dark:bg-gray-900">
                                <img
                                    src={selectedAnnouncement.imageUrl}
                                    alt={selectedAnnouncement.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                                    <div className="flex gap-2 mb-2">
                                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-white/20 backdrop-blur-md text-white border border-white/10`}>
                                            {selectedAnnouncement.type}
                                        </span>
                                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${selectedAnnouncement.status === 'Published'
                                            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                                            : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                                            }`}>
                                            {selectedAnnouncement.status}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black text-white leading-tight line-clamp-2">
                                        {selectedAnnouncement.title}
                                    </h2>
                                </div>
                            </div>
                        ) : (
                            <div className="p-8 pb-0">
                                <div className="flex gap-2 mb-4">
                                    <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${getTypeBadge(selectedAnnouncement.type)}`}>
                                        {selectedAnnouncement.type}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                                    {selectedAnnouncement.title}
                                </h2>
                            </div>
                        )}

                        <div className="p-8 space-y-6">
                            {/* Meta Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 dark:bg-gray-700/50 p-4 rounded-2xl border border-slate-100 dark:border-gray-600 space-y-1">
                                    <div className="flex items-center gap-2 text-orange-500 font-bold text-xs uppercase tracking-wider">
                                        <Calendar size={14} />
                                        <span>Date</span>
                                    </div>
                                    <p className="font-bold text-gray-900 dark:text-white text-sm">
                                        {new Date(selectedAnnouncement.eventDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </p>
                                </div>
                                {selectedAnnouncement.eventTime && (
                                    <div className="bg-slate-50 dark:bg-gray-700/50 p-4 rounded-2xl border border-slate-100 dark:border-gray-600 space-y-1">
                                        <div className="flex items-center gap-2 text-orange-500 font-bold text-xs uppercase tracking-wider">
                                            <Clock size={14} />
                                            <span>Time</span>
                                        </div>
                                        <p className="font-bold text-gray-900 dark:text-white text-sm">
                                            {selectedAnnouncement.eventTime}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Location */}
                            {selectedAnnouncement.location && (
                                <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-500/20">
                                    <MapPin className="text-orange-500 shrink-0 mt-0.5" size={18} />
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase text-orange-400 tracking-widest mb-0.5">Location</h4>
                                        <p className="text-sm font-bold text-gray-900 dark:text-orange-100">
                                            {selectedAnnouncement.location}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Message */}
                            <div>
                                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Description</h4>
                                <div className="bg-white dark:bg-gray-700/30 p-5 rounded-2xl border-2 border-slate-100 dark:border-gray-600">
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                        {selectedAnnouncement.message}
                                    </p>
                                </div>
                            </div>

                            {/* Footer Info */}
                            <div className="flex justify-between items-center text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest pt-2">
                                <span>ID: {selectedAnnouncement.announcementId}</span>
                                <span>Updated: {new Date(selectedAnnouncement.createdAt).toLocaleDateString()}</span>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <Button
                                    variant="outline"
                                    className="w-full py-6 rounded-xl border-2 border-slate-200 dark:border-gray-600 text-gray-500 dark:text-gray-300 font-black hover:bg-slate-100 dark:hover:bg-gray-700 bg-transparent"
                                    onClick={() => { setIsViewModalOpen(false); setSelectedAnnouncement(null); }}
                                >
                                    CLOSE
                                </Button>
                                {isAdmin && (
                                    <Button
                                        className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-black rounded-xl shadow-lg shadow-orange-500/20 dark:shadow-blue-500/20"
                                        onClick={() => { setIsViewModalOpen(false); openModal(selectedAnnouncement); }}
                                    >
                                        <Edit2 size={16} className="mr-2" /> EDIT
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}


            {/* ================= DELETE DIALOG ================= */}
            {isDeleteDialogOpen && selectedAnnouncement && (
                <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md p-10 rounded-[35px] shadow-2xl relative border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-black mb-2 text-gray-900 dark:text-white">Delete Announcement?</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8">
                            Are you sure you want to delete "{selectedAnnouncement.title}"? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 h-12 rounded-xl font-bold"
                                onClick={() => { setIsDeleteDialogOpen(false); setSelectedAnnouncement(null); }}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="flex-1 h-12 rounded-xl font-bold bg-red-500 hover:bg-red-600 text-white"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 'Delete'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Anouncements;