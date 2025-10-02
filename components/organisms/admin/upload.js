"use client";
import { FaPlus, FaTimes, FaSpinner, FaEdit, FaTrash } from "react-icons/fa";
import { GoTrash } from "react-icons/go";
import { MdOutlineFileUpload } from "react-icons/md";
import { useState, useEffect } from "react";

export default function NewPostPage({ isOpen = false }) {
    const [isCreateNewWorks, setIsCreateNewWorks] = useState(false);
    const [title, setTitle] = useState("");
    const [file, setFile] = useState(null);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState("");
    const [showValidation, setShowValidation] = useState(false);
    
    // Works management state
    const [works, setWorks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingWork, setEditingWork] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editFile, setEditFile] = useState(null);
    const [editImageUrl, setEditImageUrl] = useState("");
    const [showEditValidation, setShowEditValidation] = useState(false);
    
    // Delete confirmation modal state
    const [deleteWorkId, setDeleteWorkId] = useState(null);
    const [deleteWorkTitle, setDeleteWorkTitle] = useState("");
    
    // Image modal state
    const [imageModal, setImageModal] = useState({ isOpen: false, imageUrl: "", title: "" });
    
    // Toggle isHome state
    const [togglingWorkId, setTogglingWorkId] = useState(null);

    // Fetch works from API
    async function fetchWorks() {
        try {
            setLoading(true);
            const res = await fetch("/api/posts");
            if (!res.ok) throw new Error("Failed to fetch works");
            const data = await res.json();
            setWorks(data.items || []);
        } catch (err) {
            console.error("Error fetching works:", err);
            setMsg("Error fetching works: " + err.message);
        } finally {
            setLoading(false);
        }
    }

    // Load works on component mount
    useEffect(() => {
        fetchWorks();
    }, []);

    // Handle edit work
    function handleEditWork(work) {
        setEditingWork(work);
        setEditTitle(work.title);
        setEditImageUrl(work.imageUrl);
        setEditFile(null);
        setShowEditValidation(false);
    }

    // Handle delete work - show confirmation modal
    function handleDeleteWork(workId) {
        const work = works.find(w => w.id === workId);
        if (work) {
            setDeleteWorkId(workId);
            setDeleteWorkTitle(work.title);
        }
    }

    // Confirm delete work
    async function confirmDeleteWork() {
        if (!deleteWorkId) return;
        setSaving(true);
        
        try {
            const res = await fetch(`/api/posts?id=${deleteWorkId}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to delete work");
            setMsg("Work deleted successfully!");
            fetchWorks(); // Refresh the list
        } catch (err) {
            console.error("Error deleting work:", err);
            setMsg("Error deleting work: " + err.message);
        } finally {
            // Close modal
            setSaving(false);
            setDeleteWorkId(null);
            setDeleteWorkTitle("");
        }
    }

    // Cancel delete
    function cancelDelete() {
        setDeleteWorkId(null);
        setDeleteWorkTitle("");
    }

    // Toggle isHome status
    async function toggleIsHome(workId, currentIsHome) {
        setTogglingWorkId(workId);
        try {
            const res = await fetch("/api/posts", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    id: workId, 
                    title: works.find(w => w.id === workId)?.title || "",
                    imageUrl: works.find(w => w.id === workId)?.imageUrl || "",
                    isHome: !currentIsHome
                }),
            });

            if (!res.ok) throw new Error("Failed to toggle isHome status");
            
            setMsg("Home status updated successfully!");
            fetchWorks(); // Refresh the list
        } catch (err) {
            console.error("Error toggling isHome status:", err);
            setMsg("Error updating home status: " + err.message);
        } finally {
            setTogglingWorkId(null);
        }
    }

    // Handle image modal
    function openImageModal(imageUrl, title) {
        setImageModal({ isOpen: true, imageUrl, title });
    }

    function closeImageModal() {
        setImageModal({ isOpen: false, imageUrl: "", title: "" });
    }

    // Handle edit submit
    async function handleEditSubmit(e) {
        e.preventDefault();
        setMsg("");
        setShowEditValidation(true);
        
        if (!editTitle.trim()) {
            setMsg("Please provide a title.");
            return;
        }

        try {
            setSaving(true);
            let imageUrl = editImageUrl;
            
            // If a new file is selected, upload it
            if (editFile) {
                imageUrl = await uploadToCloudinary(editFile);
            }

            const res = await fetch("/api/posts", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    id: editingWork.id, 
                    title: editTitle.trim(), 
                    imageUrl 
                }),
            });

            if (!res.ok) throw new Error("Failed to update work");
            
            setEditingWork(null);
            setEditTitle("");
            setEditFile(null);
            setEditImageUrl("");
            setMsg("Work updated successfully!");
            setShowEditValidation(false);
            fetchWorks(); // Refresh the list
        } catch (err) {
            console.error("Error updating work:", err);
            setMsg("Error updating work: " + err.message);
        } finally {
            setSaving(false);
        }
    }

    async function uploadToCloudinary(file) {
        const form = new FormData();
        form.append("file", file);
        form.append(
            "upload_preset",
            process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
        );
        // optional: route into a folder
        form.append("folder", "posts");

        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

        if (!cloudName || !uploadPreset) {
            throw new Error(
                "Missing Cloudinary environment variables. Please check your .env.local file."
            );
        }

        const res = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            { method: "POST", body: form }
        );

        if (!res.ok) {
            const errorData = await res.text();
            console.error("Cloudinary upload failed:", res.status, errorData);
            throw new Error(
                `Cloudinary upload failed: ${res.status} - ${errorData}`
            );
        }
        const data = await res.json(); // { secure_url, public_id, ... }
        return data.secure_url;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setMsg("");
        
        // Show validation errors
        setShowValidation(true);
        
        if (!title.trim() || !file) {
            setMsg("Please provide a title and choose an image.");
            return;
        }

        try {
            setSaving(true);

            // 1) upload image to Cloudinary
            const imageUrl = await uploadToCloudinary(file);

            // 2) save title + imageUrl to Firestore via your API
            const res = await fetch("/api/posts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: title.trim(), imageUrl }),
            });

            if (!res.ok) throw new Error("Failed to save metadata");
            setTitle("");
            setFile(null);
            setMsg("Saved!");
            setIsCreateNewWorks(false);
            setShowValidation(false);

            fetchWorks(); // Refresh the works list
        } catch (err) {
            console.error(err);
            setMsg("Error: " + err.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className={`${isOpen ? "ml-[57px]" : "sm:ml-[180px]"} h-screen animation-effect`}>
            <div className="flex flex-col">
                {/* title */}
                <div className="w-full flex border-b-[1px] p-[11.5px] justify-between">
                    <span className="text-[14px] font-semibold sm:ml-0 ml-auto">Works</span>
                </div>


                <div className="flex flex-col p-[10px]">
                    {/* create button */}
                    <button
                        onClick={() => {
                            setIsCreateNewWorks(!isCreateNewWorks);
                            // Reset validation and form data when opening modal
                            if (!isCreateNewWorks) {
                                setShowValidation(false);
                                setTitle("");
                                setFile(null);
                            }
                        }}
                        className={`
                            cursor-pointer flex font-semibold gap-[10px] items-center p-[10px] rounded-[4px] bg-blue-50 text-blue-700 w-fit
                        `}
                    >
                        <FaPlus className="text-[16px]"/>
                        <span className="text-[14px]">Create New Works</span>
                    </button>
                    {/* modal */}
                    {isCreateNewWorks && (
                        <div className="fixed inset-0 bg-[#00000040] flex items-center justify-center z-[300]">
                            <div className="bg-white rounded-lg p-[20px] md:w-1/2 shadow-lg">
                                <div className="flex justify-between items-center mb-[20px]">
                                    <h2 className="text-[14px] font-semibold">
                                        Create New Work
                                    </h2>
                                    <button
                                        onClick={() => {
                                            setIsCreateNewWorks(false);
                                            setShowValidation(false);
                                            setTitle("");
                                            setFile(null);
                                        }}
                                        className="cursor-pointer"
                                    >
                                        <FaTimes className="text-[16px]"/>
                                    </button>
                                </div>
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-[10px]"
                                >
                                    <div className="flex items-center gap-[10px]">
                                        <label className="text-[14px] font-semibold w-[100px]">
                                            {showValidation && !title.trim() && <span className="text-red-500 mr-1">*</span>}
                                            Title
                                        </label>    
                                        <input
                                            className={`w-full px-[20px] py-[12px] border rounded-lg text-[14px] ${
                                                showValidation && !title.trim()
                                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                                                    : 'border-gray-300 focus:border-gray-400 focus:ring-gray-400'
                                            }`}
                                            placeholder="Enter title"
                                            value={title}
                                            onChange={(e) => {
                                                setTitle(e.target.value);
                                                // Only clear validation if both title and file are valid
                                                if (showValidation && e.target.value.trim() && file) {
                                                    setShowValidation(false);
                                                }
                                            }}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-[10px]">
                                        <div className="flex items-center gap-[10px]">
                                            <label className="text-[14px] font-semibold w-[100px]">
                                                {showValidation && !file && <span className="text-red-500 mr-1">*</span>}
                                                Image
                                            </label>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                id="file-upload"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const selectedFile = e.target.files?.[0] || null;
                                                    setFile(selectedFile);
                                                    // Only clear validation if both title and file are valid
                                                    if (showValidation && selectedFile && title.trim()) {
                                                        setShowValidation(false);
                                                    }
                                                }}
                                            />
                                            <label
                                                htmlFor="file-upload"
                                                className={`cursor-pointer w-full text-gray-600 gap-[10px] flex items-center px-[20px] py-[12px] border-[1.5px] border-dashed rounded-lg transition-colors ${
                                                    showValidation && !file
                                                        ? 'border-red-500 hover:border-red-600 hover:bg-red-50' 
                                                        : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                                                }`}
                                            >
                                                <MdOutlineFileUpload className="text-[14px]"/>
                                                <span className="text-[14px]">
                                                    Choose Image
                                                </span>
                                            </label>
                                        </div>
                                        {file && (
                                            <div className="flex ml-[93px] items-center justify-between gap-[10px] border border-gray-300 rounded-lg p-[10px]">
                                                <div className="flex items-center gap-[10px]">
                                                    <img
                                                        src={URL.createObjectURL(file)}
                                                        alt="Preview"
                                                        className="max-w-[80px] max-h-[80px] object-cover rounded-lg border border-gray-300"
                                                    />
                                                    <div className="text-[14px] text-gray-500">
                                                        {file ? file.name : "No file chosen"}
                                                    </div>
                                                </div>
                                                <button 
                                                    onClick={() => {
                                                        setFile(null);
                                                        // Show validation when file is removed
                                                        setShowValidation(true);
                                                    }}
                                                    className="cursor-pointer hover:text-red-500 transition-colors"
                                                >
                                                    <GoTrash className="text-[14px]"/>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <button
                                        disabled={saving}
                                        className="cursor-pointer w-full p-[10px] rounded bg-black text-white text-[14px] font-semibold"
                                    >
                                        {saving ? 
                                            <div className="flex items-center justify-center gap-[10px]">
                                                <FaSpinner className="animate-spin" />
                                                <span className="font-semibold">Submitting</span>
                                            </div>
                                            : "Submit"
                                        }
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Edit modal */}
                    {editingWork && (
                        <div className="fixed inset-0 bg-[#00000040] flex items-center justify-center z-[300]">
                            <div className="bg-white rounded-lg p-[20px] md:w-1/2 shadow-lg">
                                <div className="flex justify-between items-center mb-[20px]">
                                    <h2 className="text-[14px] font-semibold">
                                        Edit Work
                                    </h2>
                                    <button
                                        onClick={() => {
                                            setEditingWork(null);
                                            setEditTitle("");
                                            setEditFile(null);
                                            setEditImageUrl("");
                                            setShowEditValidation(false);
                                        }}
                                        className="cursor-pointer"
                                    >
                                        <FaTimes className="text-[16px]"/>
                                    </button>
                                </div>
                                <form
                                    onSubmit={handleEditSubmit}
                                    className="space-y-[10px]"
                                >
                                    <div className="flex items-center gap-[10px]">
                                        <label className="text-[14px] font-semibold w-[100px]">
                                            {showEditValidation && !editTitle.trim() && <span className="text-red-500 mr-1">*</span>}
                                            Title
                                        </label>    
                                        <input
                                            className={`w-full px-[20px] py-[12px] border rounded-lg text-[14px] ${
                                                showEditValidation && !editTitle.trim()
                                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                                                    : 'border-gray-300 focus:border-gray-400 focus:ring-gray-400'
                                            }`}
                                            placeholder="Enter title"
                                            value={editTitle}
                                            onChange={(e) => {
                                                setEditTitle(e.target.value);
                                                if (showEditValidation && e.target.value.trim()) {
                                                    setShowEditValidation(false);
                                                }
                                            }}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-[10px]">
                                        <div className="flex items-center gap-[10px]">
                                            <label className="text-[14px] font-semibold w-[100px]">
                                                Image
                                            </label>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                id="edit-file-upload"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const selectedFile = e.target.files?.[0] || null;
                                                    setEditFile(selectedFile);
                                                }}
                                            />
                                            <label
                                                htmlFor="edit-file-upload"
                                                className="cursor-pointer w-full text-gray-600 gap-[10px] flex items-center px-[20px] py-[12px] border-[1.5px] border-dashed rounded-lg transition-colors border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                                            >
                                                <MdOutlineFileUpload className="text-[14px]"/>
                                                <span className="text-[14px]">
                                                    {editFile ? "Change Image" : "Keep Current Image"}
                                                </span>
                                            </label>
                                        </div>
                                        {/* Current image preview */}
                                        <div className="flex ml-0 md:ml-[93px] items-center justify-between gap-[10px] border border-gray-300 rounded-lg p-[10px]">
                                            <div className="flex items-center gap-[10px]">
                                                <img
                                                    src={editFile ? URL.createObjectURL(editFile) : editImageUrl}
                                                    alt="Preview"
                                                    className="max-w-[80px] max-h-[80px] object-cover rounded-lg border border-gray-300"
                                                />
                                                <div className="text-[14px] text-gray-500">
                                                    {editFile ? editFile.name : "Current image"}
                                                </div>
                                            </div>
                                            {editFile && (
                                                <button 
                                                    onClick={() => {
                                                        setEditFile(null);
                                                    }}
                                                    className="cursor-pointer hover:text-red-500 transition-colors"
                                                >
                                                    <GoTrash className="text-[14px]"/>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <button
                                        disabled={saving}
                                        className="cursor-pointer w-full p-[10px] rounded bg-black text-white text-[14px] font-semibold"
                                    >
                                        {saving ? 
                                            <div className="flex items-center justify-center gap-[10px]">
                                                <FaSpinner className="animate-spin" />
                                                <span className="font-semibold">Updating</span>
                                            </div>
                                            : "Update Work"
                                        }
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Delete confirmation modal */}
                    {deleteWorkId && (
                        <div className="fixed inset-0 bg-[#00000040] flex items-center justify-center z-[300]">
                            <div className="bg-white rounded-lg p-[20px] md:w-1/2 shadow-lg">
                                <div className="flex justify-between items-center mb-[20px]">
                                    <h2 className="text-[14px] font-semibold text-red-600">
                                        Delete Work
                                    </h2>
                                    <button
                                        onClick={cancelDelete}
                                        className="cursor-pointer"
                                    >
                                        <FaTimes className="text-[16px]"/>
                                    </button>
                                </div>
                                
                                <div className="mb-[20px]">
                                    <p className="text-[14px] text-gray-700 mb-[10px]">
                                        Are you sure you want to delete this work?
                                    </p>
                                    <div className="bg-gray-50 p-[10px] rounded-lg">
                                        <p className="text-[14px] font-semibold text-gray-800">
                                            "{deleteWorkTitle}"
                                        </p>
                                        <p className="text-[12px] text-gray-500 mt-[5px]">
                                            This action cannot be undone.
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="flex gap-[10px]">
                                    <button
                                        onClick={confirmDeleteWork}
                                        disabled={saving}
                                        className="cursor-pointer w-full px-[20px] py-[10px] rounded bg-red-600 text-white text-[14px] font-semibold"
                                    >
                                        {saving ? 
                                            <div className="flex items-center justify-center gap-[5px]">
                                                <FaSpinner className="animate-spin text-[12px]" />
                                                <span>Deleting...</span>
                                            </div>
                                            : "Delete Work"
                                        }
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Image modal */}
                    {imageModal.isOpen && (
                        <div className="fixed inset-0 bg-[#00000080] flex items-center justify-center z-[300]">
                            <div className="relative max-w-[80vw] sm:max-w-[30vw] max-h-[100vh] bg-white rounded-lg shadow-lg">
                                <button
                                    onClick={closeImageModal}
                                    className="absolute top-[10px] right-[10px] z-[10] cursor-pointer p-[5px] bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                                >
                                    <FaTimes className="text-[16px] text-gray-600" />
                                </button>
                                <img
                                    src={imageModal.imageUrl}
                                    alt={imageModal.title}
                                    className="max-w-full max-h-full object-contain rounded-lg"
                                />
                            </div>
                        </div>
                    )}

                    {/* list of works */}
                    <div className="mt-[20px]">
                        <h3 className="text-[14px] font-semibold mb-[10px]">Works List</h3>
                        {loading ? (
                            <div className="flex items-center justify-center p-[20px]">
                                <FaSpinner className="animate-spin text-[16px] mr-[10px]" />
                                <span className="text-[14px]">Loading works...</span>
                            </div>
                        ) : works.length === 0 ? (
                            <div className="text-center p-[20px] text-gray-500 text-[14px]">
                                No works found. Create your first work above.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-50">
                                            <th className="border w-fit px-[10px] py-[8px] text-left text-[12px] font-semibold">No</th>
                                            <th className="border px-[10px] py-[8px] text-left text-[12px] font-semibold">Title</th>
                                            <th className="border px-[10px] py-[8px] text-left text-[12px] font-semibold">Image</th>
                                            <th className="border px-[10px] py-[8px] text-left text-[12px] font-semibold">isHome</th>
                                            <th className="border px-[10px] py-[8px] text-left text-[12px] font-semibold">Operations</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {works.map((work, index) => (
                                            <tr key={work.id} className="">
                                                <td className="border w-fit px-[10px] py-[8px] text-[12px]">{index + 1}</td>
                                                <td className="border px-[10px] py-[8px] text-[12px]">{work.title}</td>
                                                <td className="border px-[10px] py-[8px]">
                                                    <img 
                                                        src={work.imageUrl} 
                                                        alt={work.title}
                                                        className="w-[60px] h-[60px] object-cover rounded border border-gray-300 cursor-pointer"
                                                        onClick={() => openImageModal(work.imageUrl, work.title)}
                                                    />
                                                </td>
                                                <td className="border px-[10px] py-[8px]">
                                                    <button
                                                        onClick={() => toggleIsHome(work.id, work.isHome || false)}
                                                        disabled={togglingWorkId === work.id}
                                                        className={`
                                                            relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                                                            ${work.isHome ? 'bg-blue-600' : 'bg-gray-200'}
                                                            ${togglingWorkId === work.id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                                                        `}
                                                        title={work.isHome ? 'Remove from home' : 'Add to home'}
                                                    >
                                                        <span
                                                            className={`
                                                                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                                                                ${work.isHome ? 'translate-x-6' : 'translate-x-1'}
                                                            `}
                                                        />
                                                        {togglingWorkId === work.id && (
                                                            <FaSpinner className="absolute inset-0 m-auto animate-spin text-[10px]" />
                                                        )}
                                                    </button>
                                                </td>
                                                <td className="border px-[10px] py-[8px]">
                                                    <div className="flex gap-[5px]">
                                                        <button
                                                            onClick={() => handleEditWork(work)}
                                                            className="cursor-pointer p-[5px] text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                                                            title="Edit work"
                                                        >
                                                            <FaEdit className="text-[12px]" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteWork(work.id)}
                                                            className="cursor-pointer p-[5px] text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                                                            title="Delete work"
                                                        >
                                                            <FaTrash className="text-[12px]" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    
                </div>
            </div>
        </div>
    );
}
