
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { IoSearchOutline, IoEyeOutline, IoCloseOutline, IoRefreshOutline } from "react-icons/io5";
import Navbar from "../../components/Navbar";

const AdminTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [updating, setUpdating] = useState(false);

    //=========== Fetch Tickets with filter ==========================
    async function fetchTickets() {
        try {
            setLoading(true);
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/admin/ticket/all?search=${search}&status=${status}&priority=${priority}`, {
                method: 'GET',
                credentials: "include"
            });
            const data = await response.json();
            if (response.ok) {
                setTickets(data.tickets || [])
            }
            else {
                toast.error(data.error || "Failed to fetch tickets");
            }
        } catch (error) {
            toast.error("Server failed to fetch tickets");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTickets();
    }, [status, priority]);

    // ================= UPDATE STATUS OF FILTer ====================================
    async function handleStatusUpdate(ticketId, newStatus) {
        try {
            setUpdating(true);
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/admin/ticket/update/${ticketId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ status: newStatus })
            });

            const data = await response.json();
            if (!response.ok) {
                return toast.error(data.error || "Status update failed");
            }

            toast.success(data.success || "Ticket status updated");
            fetchTickets()
        } catch (error) {
            toast.error("Server failed to update ticket");
        } finally {
            setUpdating(false);
        }
    }

    function clearFilters() {
        setSearch("");
        setStatus("");
        setPriority("");
        fetchAllTickets();
    }

    // =============== Fetch all tickets =================================
    async function fetchAllTickets() {
        try {
            setLoading(true);
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/admin/ticket/all`, { credentials: "include" });
            const data = await response.json();
            if (response.ok) {
                setTickets(data.tickets || [])
            }
            else {
                toast.error(data.error || "Failed to fetch tickets");
            }
        } catch (error) {
            toast.error("Server failed to fetch tickets");
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50 p-5 md:p-8">
                <div className="max-w-7xl mx-auto space-y-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-[#243447]">Manage Tickets</h1>
                        <p className="text-gray-500 mt-1">View, search, filter and manage all user tickets.</p>
                    </div>

                    {/*=================== All search and filter box ===============================*/}
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                        <form onSubmit={(e) => { e.preventDefault(); fetchTickets(); }} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="md:col-span-2 relative">
                                <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ticket title..." className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-[#244C76]" />
                            </div>
                            <select value={status} onChange={e => setStatus(e.target.value)} className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#244C76]">
                                <option value="">All Status</option>
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                            <select value={priority} onChange={e => setPriority(e.target.value)} className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#244C76]">
                                <option value="">All Priority</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                            <div className="md:col-span-4 flex gap-3">
                                <button type="submit" className="bg-[#244C76] hover:bg-[#193B60] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2"><IoSearchOutline size={19} /> Search</button>
                                <button type="button" onClick={clearFilters} className="border border-gray-300 text-gray-600 px-5 py-3 rounded-lg font-semibold flex items-center gap-2"><IoRefreshOutline size={18} /> Clear</button>
                            </div>
                        </form>
                    </div>


                    {/* =============== Ticket Data =============================== */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="font-bold text-lg text-[#243447]">All Tickets</h2>
                            <span className="text-sm text-gray-500">{tickets.length} Tickets</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[850px]">
                                <thead className="bg-gray-50 text-gray-500 text-sm">
                                    <tr><th className="px-5 py-4">Ticket</th><th className="px-5 py-4">User</th><th className="px-5 py-4">Priority</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Created</th><th className="px-5 py-4">Action</th></tr>
                                </thead>
                                <tbody className=" divide-gray-100">
                                    {loading ? (<tr><td className="text-center py-12 text-gray-500">Loading tickets...</td></tr>)
                                        :
                                        (tickets.length > 0 ? tickets.map(ticket => (
                                            <tr key={ticket._id} className="hover:bg-gray-50">
                                                <td className="px-5 py-4"><p className="font-semibold text-[#243447]">{ticket.title}</p><p className="text-xs text-gray-400 mt-1">{ticket._id}</p></td>
                                                <td className="px-5 py-4"><p className="text-sm text-gray-700">{ticket.user?.name || "Unknown"}</p><p className="text-xs text-gray-400">{ticket.user?.email || ""}</p></td>
                                                <td className="px-5 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${ticket.priority === "High" ? "bg-red-100 text-red-700" : ticket.priority === "Medium" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{ticket.priority}</span></td>
                                                <td className="px-5 py-4">
                                                    <select value={ticket.status} disabled={updating} onChange={e => handleStatusUpdate(ticket._id, e.target.value)} className={`px-3 py-2 rounded-lg text-xs font-semibold outline-none cursor-pointer ${ticket.status === "Open" ? "bg-orange-100 text-orange-700" : ticket.status === "In Progress" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>
                                                        <option value="Open">Open</option>
                                                        <option value="In Progress">In Progress</option>
                                                        <option value="Resolved">Resolved</option>
                                                    </select>
                                                </td>
                                                <td className="px-5 py-4 text-sm text-gray-500">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                                                <td className="px-5 py-4"><button title="View Details" onClick={() => setSelectedTicket(ticket)} className="text-gray-500 hover:text-[#244C76]"><IoEyeOutline size={20} /></button></td>
                                            </tr>
                                        )) : <tr><td colSpan="6" className="text-center py-12 text-gray-500">No tickets found.</td></tr>
                                        )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/*======================= POPUP BOX FOR VIEW TICKET DETAILS ========================================== */}
                {selectedTicket && (
                    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4 py-6">
                        <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-[#243447]">Ticket Details</h2>
                                <button onClick={() => setSelectedTicket(null)} className="text-gray-500 hover:text-red-500"><IoCloseOutline size={25} /></button>
                            </div>
                            <div className="space-y-5">
                                <div><p className="text-sm text-gray-500 mb-1">Ticket Title</p><h3 className="font-semibold text-[#243447]">{selectedTicket.title}</h3></div>
                                <div><p className="text-sm text-gray-500 mb-1">Description</p><p className="text-gray-700 whitespace-pre-wrap">{selectedTicket.description}</p></div>
                                <div><p className="text-sm text-gray-500 mb-1">Submitted By</p><p className="font-medium text-[#243447]">{selectedTicket.user?.name || "Unknown"}</p><p className="text-sm text-gray-500">{selectedTicket.user?.email || ""}</p></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><p className="text-sm text-gray-500 mb-2">Priority</p><span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedTicket.priority === "High" ? "bg-red-100 text-red-700" : selectedTicket.priority === "Medium" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{selectedTicket.priority}</span></div>
                                    <div><p className="text-sm text-gray-500 mb-2">Status</p><span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedTicket.status === "Open" ? "bg-orange-100 text-orange-700" : selectedTicket.status === "In Progress" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>{selectedTicket.status}</span></div>
                                </div>
                                <div><p className="text-sm text-gray-500 mb-1">Created At</p><p className="text-gray-700 text-sm">{new Date(selectedTicket.createdAt).toLocaleString()}</p></div>
                            </div>
                            <button onClick={() => setSelectedTicket(null)} className="w-full mt-7 bg-[#244C76] hover:bg-[#193B60] text-white py-3 rounded-lg font-semibold">Close</button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminTickets;
