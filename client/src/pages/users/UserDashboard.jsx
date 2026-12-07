
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoTicketOutline, IoTimeOutline, IoCheckmarkCircleOutline, IoAddOutline, IoSearchOutline, IoEyeOutline, IoCreateOutline, IoTrashOutline } from "react-icons/io5";
import Navbar from "../../components/Navbar";
import { ContextAPIData } from "../../context/ContextData";
import { toast } from "react-toastify";


export default function UserDashboard() {
    const [tickets, setTickets] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const { currentUser } = useContext(ContextAPIData)
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [editTicket, setEditTicket] = useState(null);
    const [editLoading, setEditLoadiing] = useState(false)



    //Retriving ticket from backend
    const fetchTicket = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/ticket/get`, {
                method: "GET",
                credentials: 'include'
            })

            const data = await response.json()
            if (response.ok) {
                setTickets(data.tickets)
            }
        }
        catch (e) {
            console.error("Server failed to load ticket")
        }
    }

    useEffect(() => {
        fetchTicket()
    }, [tickets])


    const filteredTickets = tickets.filter(ticket =>
        ticket.title.toLowerCase().includes(search.toLowerCase()) &&
        (status === "All" || ticket.status === status)
    );

    //========= set style based on object======================================
    const statusStyle = {
        Open: "bg-orange-50 text-orange-600",
        "In Progress": "bg-blue-50 text-[#244C76]",
        Resolved: "bg-green-50 text-green-600"
    };

    const priorityStyle = {
        High: "text-red-600",
        Medium: "text-orange-600",
        Low: "text-green-600"
    };

    //=================== DELETE A TICKET =======================================================
    const handleDelete = async (ticketID) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/ticket/delete/${ticketID}`, {
                method: "DELETE",
                credentials: "include"
            })

            const data = await response.json()
            if (data.success) {
                toast.success(data.success)
            }
            else {
                toast.error(data.error)
            }
        }
        catch (e) {
            console.error("Server failed to delete ticket: ", e)
            toast.error("Server failed to delete ticket")
        }
    }


    // ======================== EDIT A TICKET =================================================================
    const handleUpdateChange = (e) => {
        setEditTicket({
            ...editTicket,
            [e.target.name]: e.target.value
        })
    }

    const handleEditTicket = async (ticket) => {
        setEditTicket({
            id:ticket._id,
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority
        })
    }

    const handleUpdateSubmit = async (e) => {
        e.preventDefault()
        setEditLoadiing(true)
        const {title, description,priority}=editTicket
        try {

            if(!title || !description){
                toast.error("Title and description is required")
                return;
            }

            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/ticket/update/${editTicket.id}`,{
                method:'PUT',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({
                    title:title,
                    description:description,
                    priority:priority
                }),
                credentials:'include'
            })
            const data = await response.json()
            if (data.success) {
                toast.success(data.success)
                setEditTicket(null)
            }
            else {
                toast.error(data.error)
            }
        }
        catch (e) {
            console.error("Server failed to update ticket: ", e)
            toast.error("Server failed to update ticket")
        }
        finally {
            setEditLoadiing(false)
        }

    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">

                    {/* header Section */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-5 mb-10">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-[#55799C]">User Dashboard</p>
                            <h1 className="text-3xl font-bold text-[#243447] mt-2">Welcome Back, {currentUser?.user?.name}! 👋</h1>
                            <p className="text-gray-500 mt-2">Manage your support tickets and track their progress.</p>
                        </div>
                        <Link to="/ticket/create" className="flex items-center justify-center gap-2 bg-[#244C76] hover:bg-[#1B3B5D] text-white px-5 py-3 rounded-lg font-semibold transition">
                            <IoAddOutline size={21} /> Create Ticket
                        </Link>
                    </div>

                    {/* Dashboard Info */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                        <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between hover:shadow-md transition">
                            <div><p className="text-sm text-gray-500">Total Tickets</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.length}</h2></div>
                            <div className="bg-blue-50 text-[#244C76] p-4 rounded-xl text-2xl"><IoTicketOutline /></div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between hover:shadow-md transition">
                            <div><p className="text-sm text-gray-500">Open Tickets</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.filter(t => t.status === "Open").length}</h2></div>
                            <div className="bg-orange-50 text-orange-600 p-4 rounded-xl text-2xl"><IoTimeOutline /></div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between hover:shadow-md transition">
                            <div><p className="text-sm text-gray-500">Resolved</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.filter(t => t.status === "Resolved").length}</h2></div>
                            <div className="bg-green-50 text-green-600 p-4 rounded-xl text-2xl"><IoCheckmarkCircleOutline /></div>
                        </div>
                    </div>

                    {/*================= Recent Tickets Section ================= */}
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-[#243447]">My Support Tickets</h2>
                            <p className="text-sm text-gray-500 mt-1">View and manage your support requests.</p>
                        </div>

                        {/* Search and Filter */}
                        <div className="p-6 flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1">
                                <IoSearchOutline className="absolute left-3 top-3 text-gray-400 text-xl" />
                                <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tickets..." className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-[#244C76] text-sm" />
                            </div>
                            <select value={status} onChange={e => setStatus(e.target.value)} className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#244C76] text-sm bg-white">
                                <option value="All">All Status</option>
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                        </div>

                        {/* All Ticket data */}
                        <div id="tickets" className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                                    <tr>
                                        <th className="px-6 py-4">Ticket ID</th>
                                        <th className="px-6 py-4">Title</th>
                                        <th className="px-6 py-4">Priority</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Created</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredTickets.map(ticket => (
                                        <tr key={ticket._id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 text-sm font-semibold text-[#244C76]">{ticket._id}</td>
                                            <td className="px-6 py-4 text-sm font-medium text-[#243447] min-w-52">{ticket.title}</td>
                                            <td className={`px-6 py-4 text-sm font-semibold ${priorityStyle[ticket.priority]}`}>{ticket.priority}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[ticket.status]}`}>{ticket.status}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{new Date(ticket.createdAt).toLocaleString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    {/* View buttons */}
                                                    <button onClick={() => setSelectedTicket(ticket)} className="text-[#244C76] hover:text-[#55799C] cursor-pointer"><IoEyeOutline size={19} /></button>
                                                    {ticket.status === "Open" && <>
                                                        <button title="Edit" onClick={() => handleEditTicket(ticket)} className="text-gray-500 hover:text-[#244C76] cursor-pointer"><IoCreateOutline size={19} /></button>
                                                        <button title="Delete" onClick={() => handleDelete(ticket._id)} className="text-red-500 hover:text-red-700 cursor-pointer"><IoTrashOutline size={19} /></button>
                                                    </>}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredTickets.length === 0 && <div className="py-12 text-center text-gray-500"><IoTicketOutline className="mx-auto text-4xl mb-3 text-gray-300" /><p className="font-medium text-[#243447]">No tickets found</p><p className="text-sm mt-1">Try changing your search or filter.</p></div>}
                        </div>
                        <div className="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">Showing {filteredTickets.length} of {tickets.length} tickets</div>
                    </div>

                </div>

                {/* VIEW TICKET POPUP */}
                {selectedTicket && (
                    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
                        <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-[#243447]">Ticket Details</h2>
                                <button onClick={() => setSelectedTicket(null)} className="text-gray-500 hover:text-red-500 text-xl">✕</button>
                            </div>
                            <div className="space-y-4">
                                <div><p className="text-sm text-gray-500">Ticket Title</p><p className="font-semibold text-[#243447]">{selectedTicket.title}</p></div>
                                <div><p className="text-sm text-gray-500">Description</p><p className="text-sm text-gray-700">{selectedTicket.description}</p></div>
                                <div><p className="text-sm text-gray-500">Priority</p><p className={`font-semibold ${priorityStyle[selectedTicket.priority]}`}>{selectedTicket.priority}</p></div>
                                <div><p className="text-sm text-gray-500">Status</p><p className={`font-semibold ${statusStyle[selectedTicket.status]} inline-block p-1 px-4 rounded-full`}>{selectedTicket.status}</p></div>
                                <div><p className="text-sm text-gray-500">Created At</p><p className="text-sm text-gray-700">{new Date(selectedTicket.createdAt).toLocaleString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })}</p></div>
                            </div>
                            <button onClick={() => setSelectedTicket(null)} className="w-full mt-7 bg-[#244C76] hover:bg-[#193B60] text-white py-3 rounded-lg font-semibold">Close</button>
                        </div>
                    </div>
                )}

                {/* EDITs POPUP BOX */}

                {editTicket && (
                    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4 py-6">
                        <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-[#243447]">Update Ticket</h2>
                                <button type="button" onClick={() => setEditTicket(null)} className="text-gray-500 hover:text-red-500 text-xl">✕</button>
                            </div>
                            <form onSubmit={handleUpdateSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-[#243447] mb-2">Ticket Title</label>
                                    <input name="title" value={editTicket.title || ""} onChange={handleUpdateChange} required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#244C76]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#243447] mb-2">Description</label>
                                    <textarea name="description" value={editTicket.description || ""} onChange={handleUpdateChange} rows="4" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none resize-none focus:border-[#244C76]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#243447] mb-2">Priority</label>
                                    <select name="priority" value={editTicket.priority || "Low"} onChange={handleUpdateChange} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#244C76]">
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={() => setEditTicket(null)} className="w-full border border-gray-300 text-gray-600 py-3 rounded-lg font-semibold">Cancel</button>
                                    <button disabled={editLoading} type="submit" className="w-full bg-[#244C76] hover:bg-[#193B60] text-white py-3 rounded-lg font-semibold disabled:opacity-50">{editLoading ? 'Updating...':'Update Ticket'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </>
    );
}
