"use client";

import React, { useState, useEffect } from 'react';
import {
    Calendar as CalendarIcon,
    MapPin,
    User,
    Clock,
    Plus,
    Edit2,
    Trash2,
    Search,
    Loader2,
    Phone,
    FileText,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    X,
    AlertCircle,
    Users,
    Eye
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
import { toast } from 'react-toastify';

// --- Types ---
interface DailyVisitor {
    _id: string;
    dVisitorId: string;
    srNo: number;
    dayKey: string;
    name: string;
    phone: string | null;
    address: string | null;
    reason: string;
    remark: string | null;
    visitDate: string;
    createdAt: string;
}

const DailyVisit = () => {
    const [visitors, setVisitors] = useState<DailyVisitor[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeSearchTerm, setActiveSearchTerm] = useState('');
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [filterMode, setFilterMode] = useState<'date' | 'all'>('date');

    // Modal States
    const [showModal, setShowModal] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedVisitor, setSelectedVisitor] = useState<DailyVisitor | null>(null);
    const [editingVisitor, setEditingVisitor] = useState<DailyVisitor | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        reason: '',
        remark: '',
        visitDate: new Date().toISOString().split('T')[0],
    });

    // Check user role
    const storedAdmin = typeof window !== 'undefined' ? localStorage.getItem('admin') : null;
    let userRole = 'staff';
    try {
        userRole = storedAdmin ? JSON.parse(storedAdmin).role : 'staff';
    } catch (e) {
        userRole = 'staff';
    }
    const isAdmin = userRole === 'superadmin' || userRole === 'admin';

    // Fetch Visitors
    const fetchVisitors = async () => {
        setLoading(true);
        setError(null);
        try {
            let response;
            if (filterMode === 'date') {
                response = await api.get(`/daily-visitors/by-date/${selectedDate}`);
            } else {
                response = await api.get('/daily-visitors');
            }
            setVisitors(response.data.data || []);
        } catch (err: any) {
            console.error('Fetch error:', err);
            setError(err.response?.data?.message || 'Failed to fetch visitors');
            setVisitors([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVisitors();
    }, [selectedDate, filterMode]);

    // Filter Logic
    const filteredVisitors = visitors.filter(item =>
        item.name.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        (item.phone || '').includes(activeSearchTerm) ||
        (item.address || '').toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        item.reason.toLowerCase().includes(activeSearchTerm.toLowerCase())
    );

    // Navigate Date
    const navigateDate = (days: number) => {
        const date = new Date(selectedDate);
        date.setDate(date.getDate() + days);
        setSelectedDate(date.toISOString().split('T')[0]);
    };

    // Reset Form
    const resetForm = () => {
        setFormData({
            name: '',
            phone: '',
            address: '',
            reason: '',
            remark: '',
            visitDate: selectedDate,
        });
        setEditingVisitor(null);
    };

    // Open Modal
    const openModal = (visitor?: DailyVisitor) => {
        if (visitor) {
            setEditingVisitor(visitor);
            setFormData({
                name: visitor.name,
                phone: visitor.phone || '',
                address: visitor.address || '',
                reason: visitor.reason,
                remark: visitor.remark || '',
                visitDate: visitor.visitDate.split('T')[0],
            });
        } else {
            resetForm();
        }
        setShowModal(true);
    };

    // Submit (Create/Update)
    const handleSubmit = async () => {
        if (!formData.name || !formData.reason) {
            alert('Please fill in required fields (Name and Reason)');
            return;
        }
        setIsSubmitting(true);
        try {
            const payload = {
                name: formData.name,
                phone: formData.phone || null,
                address: formData.address || null,
                reason: formData.reason,
                remark: formData.remark || null,
                visitDate: formData.visitDate,
            };

            if (editingVisitor) {
                await api.put(`/daily-visitors/${editingVisitor._id}`, payload);
                toast.success('Visitor updated successfully!');
            } else {
                await api.post('/daily-visitors', payload);
                toast.success('Visitor added successfully!');
            }

            setShowModal(false);
            resetForm();
            fetchVisitors();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to save visitor');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Delete Visitor
    const handleDelete = async () => {
        if (!selectedVisitor) return;
        setIsSubmitting(true);
        try {
            await api.delete(`/daily-visitors/${selectedVisitor._id}`);
            alert('Visitor deleted successfully!');
            setIsDeleteDialogOpen(false);
            setSelectedVisitor(null);
            fetchVisitors();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to delete visitor');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Format Date
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const formatTime = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500">
            {/* ================= HEADER ================= */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 p-6 rounded-3xl bg-white border border-orange-50 shadow-sm border-gray-100 dark:border-gray-100/10 dark:bg-slate-900/70 dark:backdrop-blur-xl dark:shadow-[0_0_35px_rgba(0,0,0,.6)]">
                <div>
                    <h1 className="text-xl md:text-2xl font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2 md:gap-3">
                        <Users className="h-6 w-6 md:h-7 md:w-7 text-orange-500" />
                        Daily Visitors
                    </h1>
                    <p className="text-xs md:text-sm font-medium text-gray-400 dark:text-gray-300">
                        Track and manage daily visitor entries
                    </p>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap justify-end items-center gap-2 w-full md:w-auto">
                    {/* Date Navigation */}
                    <div className="flex items-center gap-1 bg-gray-100 dark:bg-blue-900/60 rounded-2xl p-1">
                        <button
                            onClick={() => navigateDate(-1)}
                            className="p-1.5 md:p-2 rounded-xl hover:bg-white dark:hover:bg-white/10 transition-colors"
                        >
                            <ChevronLeft size={16} className="text-gray-600 dark:text-gray-300" />
                        </button>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="bg-transparent text-center font-medium text-gray-700 dark:text-white outline-none w-[120px] md:w-[140px] text-sm [color-scheme:light] dark:[color-scheme:dark]"
                        />
                        <button
                            onClick={() => navigateDate(1)}
                            className="p-1.5 md:p-2 rounded-xl hover:bg-white dark:hover:bg-white/10 transition-colors"
                        >
                            <ChevronRight size={16} className="text-gray-600 dark:text-gray-300" />
                        </button>
                    </div>

                    {/* Filter Mode */}
                    <select
                        value={filterMode}
                        onChange={(e) => setFilterMode(e.target.value as 'date' | 'all')}
                        className="h-10 md:h-12 px-3 md:px-4 rounded-2xl border border-gray-300 bg-white text-gray-700 font-medium focus:border-orange-500 focus:outline-none dark:bg-blue-900/60 dark:text-white dark:border-white/10 text-sm"
                    >
                        <option value="date">By Date</option>
                        <option value="all">All Records</option>
                    </select>

                    {/* Search Bar */}
                    <div className="relative flex-1 md:flex-none md:w-64">
                        <input
                            type="text"
                            placeholder="Search visitors..."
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
                            <span className="hidden sm:inline font-bold">Add Visitor</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <p className="text-red-700 dark:text-red-300 font-medium">{error}</p>
                    <Button variant="outline" size="sm" onClick={fetchVisitors} className="ml-auto">
                        Retry
                    </Button>
                </div>
            )}

            {/* ================= TABLE ================= */}
            <div className="border rounded-2xl overflow-hidden overflow-x-auto bg-white dark:bg-slate-900/60 shadow-xl border-gray-100 dark:border-white/5">
                <Table className="w-full min-w-[1200px] table-auto">
                    <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
                        <TableRow className="border-none border-gray-100 dark:border-white/5">
                            <TableHead className="bg-orange-500 w-24 text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">Sr No</TableHead>
                            <TableHead className="bg-orange-500 min-w-[200px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">Name</TableHead>
                            <TableHead className="bg-orange-500 w-36 min-w-[140px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">Phone</TableHead>
                            <TableHead className="bg-orange-500 w-44 min-w-[150px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">Address</TableHead>
                            <TableHead className="bg-orange-500 min-w-[200px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">Reason</TableHead>
                            <TableHead className="bg-orange-500 w-32 min-w-[140px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">Visit Time</TableHead>
                            <TableHead className="bg-orange-500 w-40 text-white dark:bg-slate-800 px-4 text-center border-r border-white/20 last:border-r-0">Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-20 text-orange-500 font-bold animate-pulse dark:text-white border-gray-100 dark:border-white/5">
                                    Loading data...
                                </TableCell>
                            </TableRow>
                        ) : filteredVisitors.length > 0 ? (
                            filteredVisitors.map((item, index) => (
                                <TableRow
                                    key={item._id}
                                    className="dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100 group"
                                >
                                    {/* Sr No */}
                                    <TableCell className="font-bold text-center text-gray-600 dark:text-gray-300 px-6 border-gray-100 dark:border-white/5">
                                        {item.srNo || index + 1}
                                    </TableCell>

                                    {/* Name */}
                                    <TableCell className="font-bold text-gray-700 dark:text-gray-200 py-4 px-6 border-gray-100 dark:border-white/5">
                                        {item.name}
                                    </TableCell>

                                    {/* Phone */}
                                    <TableCell className="font-medium text-black dark:text-gray-100 px-6 border-gray-100 dark:border-white/5">
                                        {item.phone || '-'}
                                    </TableCell>

                                    {/* Address */}
                                    <TableCell className="text-black dark:text-gray-100 text-sm px-6 border-gray-100 dark:border-white/5 max-w-[180px]">
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} className="text-orange-400 shrink-0" />
                                            <span className="truncate text-sm block font-bold">{item.address || '-'}</span>
                                        </div>
                                    </TableCell>

                                    {/* Reason */}
                                    <TableCell className="text-black dark:text-gray-100 text-xs px-6 border-gray-100 dark:border-white/5 max-w-[200px]">
                                        <span className="truncate block">{item.reason}</span>
                                    </TableCell>

                                    {/* Visit Time */}
                                    <TableCell className="px-6 border-gray-100 dark:border-white/5">
                                        <div className="font-medium text-black dark:text-gray-100 text-xs">
                                            {formatDate(item.visitDate)}
                                        </div>
                                        <div className="text-xs text-gray-400 mt-1">
                                            {formatTime(item.createdAt)}
                                        </div>
                                    </TableCell>

                                    {/* Actions */}
                                    <TableCell className="text-center px-6 whitespace-nowrap border-gray-100 dark:border-white/5">
                                        <div className="flex justify-center gap-2 items-center">
                                            {isAdmin && (
                                                <>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-9 w-9 text-blue-400 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/10 rounded-full transition-colors"
                                                        onClick={() => openModal(item)}
                                                    >
                                                        <Edit2 size={16} />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-9 w-9 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 rounded-full transition-colors"
                                                        onClick={() => { setSelectedVisitor(item); setIsDeleteDialogOpen(true); }}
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
                                <TableCell colSpan={7} className="text-center py-12 border-gray-100 dark:border-white/5">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="bg-gray-100 dark:bg-slate-800 p-4 rounded-full">
                                            <Users className="h-8 w-8 text-gray-400" />
                                        </div>
                                        <p className="text-gray-400 font-medium">No visitors found</p>
                                        {activeSearchTerm && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => { setSearchTerm(''); setActiveSearchTerm(''); }}
                                            >
                                                Clear Search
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
                                    {editingVisitor ? 'Update Visitor' : 'New Daily Visitor'}
                                </h2>
                                <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                                    {editingVisitor ? 'Edit visitor details' : 'Register a new walk-in visitor'}
                                </p>
                            </div>

                            <div className="p-8 space-y-5">
                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Name *</label>
                                    <input
                                        placeholder="Visitor's full name"
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Phone</label>
                                        <input
                                            placeholder="Contact number"
                                            className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Visit Date</label>
                                        <input
                                            type="date"
                                            className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                            value={formData.visitDate}
                                            onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Address</label>
                                    <input
                                        placeholder="Visitor's address"
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Reason *</label>
                                    <textarea
                                        placeholder="Purpose of visit..."
                                        rows={2}
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-medium text-sm italic resize-none"
                                        value={formData.reason}
                                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Remarks</label>
                                    <textarea
                                        placeholder="Additional notes..."
                                        rows={2}
                                        className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-medium text-sm italic resize-none"
                                        value={formData.remark}
                                        onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                                    />
                                </div>

                                <Button
                                    className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin mr-2" size={20} /> : null}
                                    {editingVisitor ? "SAVE CHANGES" : "REGISTER VISITOR"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            {/* ================= DELETE DIALOG ================= */}
            {isDeleteDialogOpen && selectedVisitor && (
                <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md p-10 rounded-[35px] shadow-2xl relative border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-black mb-2 text-gray-900 dark:text-white">Delete Visitor?</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8">
                            Are you sure you want to delete the record for "{selectedVisitor.name}"? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 h-12 rounded-xl font-bold"
                                onClick={() => { setIsDeleteDialogOpen(false); setSelectedVisitor(null); }}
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

export default DailyVisit;