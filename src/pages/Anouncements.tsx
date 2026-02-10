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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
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

            {/* ================= TABLE ================= */}
            <div className="border rounded-2xl overflow-hidden overflow-x-auto bg-white dark:bg-slate-900/60 shadow-xl border-gray-100 dark:border-white/5">
                <Table className="w-full table-auto">
                    <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
                        <TableRow className="border-none border-gray-100 dark:border-white/5">
                            <TableHead className="bg-orange-500 w-20 text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">Sr No</TableHead>
                            <TableHead className="bg-orange-500 min-w-[300px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Title</TableHead>
                            <TableHead className="bg-orange-500 min-w-[120px] text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">Type</TableHead>
                            <TableHead className="bg-orange-500 min-w-[150px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Date & Time</TableHead>
                            <TableHead className="bg-orange-500 min-w-[200px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Location</TableHead>
                            <TableHead className="bg-orange-500 min-w-[130px] text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">Status</TableHead>
                            <TableHead className="bg-orange-500 min-w-[120px] text-white dark:bg-slate-800 text-center border-r border-white/20 last:border-r-0">View</TableHead>
                            <TableHead className="bg-orange-500 w-24 text-white dark:bg-slate-800 px-4 text-center border-r border-white/20 last:border-r-0">Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center py-20 text-orange-500 font-bold animate-pulse dark:text-white border-gray-100 dark:border-white/5">
                                    Loading data...
                                </TableCell>
                            </TableRow>
                        ) : filteredAnnouncements.length > 0 ? (
                            filteredAnnouncements.map((item, index) => (
                                <TableRow
                                    key={item._id}
                                    className="dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100 group"
                                >
                                    {/* Sr No */}
                                    <TableCell className="font-bold text-center text-gray-600 dark:text-gray-300 px-6 border-gray-100 dark:border-white/5">
                                        {index + 1}
                                    </TableCell>

                                    {/* Title */}
                                    <TableCell className="px-6 border-gray-100 dark:border-white/5">
                                        <div className="font-bold text-gray-700 dark:text-gray-200">{item.title}</div>
                                        <div className="text-xs text-gray-400 mt-1 line-clamp-1">{item.message}</div>
                                    </TableCell>

                                    {/* Type */}
                                    <TableCell className="px-6 text-center border-gray-100 dark:border-white/5">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getTypeBadge(item.type)}`}>
                                            {item.type}
                                        </span>
                                    </TableCell>

                                    {/* Date & Time */}
                                    <TableCell className="px-6 border-gray-100 dark:border-white/5">
                                        <div className="font-medium text-black dark:text-gray-100 text-xs">
                                            {new Date(item.eventDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </div>
                                        {item.eventTime && (
                                            <div className="text-xs text-gray-400 mt-1">
                                                {item.eventTime}
                                            </div>
                                        )}
                                    </TableCell>

                                    {/* Location */}
                                    <TableCell className="px-6 border-gray-100 dark:border-white/5 max-w-[180px]">
                                        <span className="text-black dark:text-gray-100 text-xs truncate block">
                                            {item.location || '-'}
                                        </span>
                                    </TableCell>

                                    {/* Status */}
                                    <TableCell className="px-6 text-center border-gray-100 dark:border-white/5">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Published'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300'
                                            : 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-300'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </TableCell>

                                    {/* View Button */}
                                    <TableCell className="text-center whitespace-nowrap border-gray-100 dark:border-white/5">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="rounded-xl border border-orange-100 bg-white text-orange-600 hover:bg-orange-50 hover:text-orange-600 dark:bg-blue-700/60 dark:text-white dark:border-white/20 dark:hover:bg-blue-600 h-8 px-4 font-bold text-xs"
                                            onClick={() => { setSelectedAnnouncement(item); setIsViewModalOpen(true); }}
                                        >
                                            <Eye size={14} className='mr-2' />
                                            View
                                        </Button>
                                    </TableCell>

                                    {/* Actions */}
                                    <TableCell className="text-center px-6 whitespace-nowrap border-gray-100 dark:border-white/5">
                                        <div className="flex justify-center gap-2 items-center">
                                            {isAdmin && (
                                                <>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-9 w-9 text-orange-500 hover:bg-blue-50 rounded-full"
                                                        onClick={() => openModal(item)}
                                                    >
                                                        <Edit2 size={16} />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-9 w-9 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-gray-700 rounded-full"
                                                        onClick={() => { setSelectedAnnouncement(item); setIsDeleteDialogOpen(true); }}
                                                    >
                                                        <Trash2 size={16} />
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center py-12 border-gray-100 dark:border-white/5">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="bg-gray-100 dark:bg-slate-800 p-4 rounded-full">
                                            <Bell className="h-8 w-8 text-gray-400" />
                                        </div>
                                        <p className="text-gray-400 font-medium">No announcements found</p>
                                        {(activeSearchTerm || filterType !== 'all') && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => { setSearchTerm(''); setActiveSearchTerm(''); setFilterType('all'); }}
                                            >
                                                Clear Filters
                                            </Button>
                                        )}
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* ================= CREATE/EDIT MODAL ================= */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-lg p-10 rounded-[35px] shadow-2xl relative border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <button
                            className="absolute top-6 right-6 p-2 bg-gray-50 hover:bg-gray-100 dark:bg-white/5 dark:hover:bg-white/10 rounded-full transition-colors"
                            onClick={() => { setShowModal(false); resetForm(); }}
                        >
                            <X className="text-gray-400 dark:text-gray-300" size={20} />
                        </button>

                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">
                            {editingAnnouncement ? 'Update' : 'Create'}
                        </h2>
                        <p className="text-gray-500 font-bold mb-8 text-xs uppercase tracking-widest dark:text-gray-400">
                            Announcement Details
                        </p>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Title</label>
                                <input
                                    placeholder="Announcement title"
                                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-14 px-5 text-sm font-bold transition-all outline-none text-gray-900 dark:text-white dark:placeholder-gray-600"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Message</label>
                                <textarea
                                    placeholder="Detailed message..."
                                    rows={4}
                                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl px-5 py-4 text-sm font-medium transition-all outline-none text-gray-900 dark:text-white dark:placeholder-gray-600 resize-none"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Event Date</label>
                                    <input
                                        type="date"
                                        className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-14 px-5 text-sm font-bold transition-all outline-none text-gray-900 dark:text-white"
                                        value={formData.eventDate}
                                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Event Time</label>
                                    <input
                                        type="time"
                                        className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-14 px-5 text-sm font-bold transition-all outline-none text-gray-900 dark:text-white"
                                        value={formData.eventTime}
                                        onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Location</label>
                                <input
                                    placeholder="Event location"
                                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-14 px-5 text-sm font-bold transition-all outline-none text-gray-900 dark:text-white dark:placeholder-gray-600"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Type</label>
                                    <select
                                        className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-14 px-5 text-sm font-bold transition-all outline-none text-gray-900 dark:text-white"
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value as AnnouncementType })}
                                    >
                                        {ANNOUNCEMENT_TYPES.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Status</label>
                                    <select
                                        className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-14 px-5 text-sm font-bold transition-all outline-none text-gray-900 dark:text-white"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Draft' | 'Published' })}
                                    >
                                        <option value="Published">Published</option>
                                        <option value="Draft">Draft</option>
                                    </select>
                                </div>
                            </div>

                            {/* Image Upload */}
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest dark:text-gray-400">Image (Optional)</label>
                                <label className="cursor-pointer block">
                                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:border-orange-500 transition-colors">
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
                                variant="defaultOrange"
                                className="w-full bg-orange-500 dark:bg-blue-600 dark:hover:bg-blue-500 hover:bg-orange-600 text-white rounded-[20px] h-14 text-lg font-black shadow-lg shadow-orange-500/20 mt-8 transition-all active:scale-95"
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? <Loader2 className="animate-spin mr-2" size={20} /> : null}
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ================= VIEW MODAL ================= */}
            {isViewModalOpen && selectedAnnouncement && (
                <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-lg p-10 rounded-[35px] shadow-2xl relative border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <button
                            className="absolute top-6 right-6 p-2 bg-gray-50 hover:bg-gray-100 dark:bg-white/5 dark:hover:bg-white/10 rounded-full transition-colors"
                            onClick={() => { setIsViewModalOpen(false); setSelectedAnnouncement(null); }}
                        >
                            <X className="text-gray-400 dark:text-gray-300" size={20} />
                        </button>

                        <div className="flex items-center gap-2 mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getTypeBadge(selectedAnnouncement.type)}`}>
                                {selectedAnnouncement.type}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${selectedAnnouncement.status === 'Published' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300' : 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-300'}`}>
                                {selectedAnnouncement.status}
                            </span>
                        </div>

                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-4">
                            {selectedAnnouncement.title}
                        </h2>

                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-6">
                            <span className="flex items-center gap-1">
                                <Calendar size={14} className="text-orange-500" />
                                {new Date(selectedAnnouncement.eventDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                            {selectedAnnouncement.eventTime && (
                                <span className="flex items-center gap-1">
                                    <Clock size={14} className="text-orange-500" />
                                    {selectedAnnouncement.eventTime}
                                </span>
                            )}
                        </div>

                        {selectedAnnouncement.imageUrl && (
                            <div className="rounded-2xl overflow-hidden mb-6">
                                <img src={selectedAnnouncement.imageUrl} alt={selectedAnnouncement.title} className="w-full h-auto" />
                            </div>
                        )}

                        <div className="mb-6">
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 dark:text-gray-400">Message</h4>
                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selectedAnnouncement.message}</p>
                        </div>

                        {selectedAnnouncement.location && (
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                                <MapPin size={16} className="text-orange-500" />
                                {selectedAnnouncement.location}
                            </div>
                        )}

                        <div className="text-xs text-gray-400 border-t dark:border-gray-700 pt-4">
                            <p>ID: {selectedAnnouncement.announcementId}</p>
                            <p>Created: {new Date(selectedAnnouncement.createdAt).toLocaleString()}</p>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <Button
                                variant="outline"
                                className="flex-1 h-12 rounded-xl font-bold"
                                onClick={() => { setIsViewModalOpen(false); setSelectedAnnouncement(null); }}
                            >
                                Close
                            </Button>
                            {isAdmin && (
                                <Button
                                    variant="defaultOrange"
                                    className="flex-1 h-12 rounded-xl font-bold bg-orange-500 hover:bg-orange-600 text-white dark:bg-blue-600 dark:hover:bg-blue-500"
                                    onClick={() => { setIsViewModalOpen(false); openModal(selectedAnnouncement); }}
                                >
                                    <Edit2 size={16} className="mr-2" /> Edit
                                </Button>
                            )}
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