
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { IoTicketOutline, IoTimeOutline, IoCheckmarkCircleOutline, IoAlertCircleOutline } from "react-icons/io5";
import Navbar from "../../components/Navbar";

const AdminDashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchTickets() {
        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/admin/ticket/all`, { credentials: "include" });
            const data = await response.json();
            if (response.ok) setTickets(data.tickets || []);
            else toast.error(data.error || "Failed to fetch tickets");
        } catch (error) {
            toast.error("Server failed to fetch tickets");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTickets();
    }, []);

    if (loading) return <div className="min-h-screen flex justify-center items-center text-gray-500">Loading Dashboard...</div>;

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50 p-5 md:p-8">
                <div className="max-w-7xl mx-auto space-y-8">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-[#243447]">Admin Dashboard</h1>
                            <p className="text-gray-500 mt-1">Monitor and manage all support tickets.</p>
                        </div>
                        <Link to="/admin/tickets" className="bg-[#244C76] hover:bg-[#193B60] text-white px-5 py-3 rounded-lg font-semibold text-sm text-center transition">Manage All Tickets</Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                        <div className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
                            <div><p className="text-gray-500 text-sm">Total Tickets</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.length}</h2></div>
                            <div className="p-4 rounded-xl bg-blue-100 text-blue-700"><IoTicketOutline size={24} /></div>
                        </div>
                        <div className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
                            <div><p className="text-gray-500 text-sm">Open Tickets</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.filter(t => t.status === "Open").length}</h2></div>
                            <div className="p-4 rounded-xl bg-orange-100 text-orange-700"><IoTimeOutline size={24} /></div>
                        </div>
                        <div className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
                            <div><p className="text-gray-500 text-sm">In Progress</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.filter(t => t.status === "In Progress").length}</h2></div>
                            <div className="p-4 rounded-xl bg-purple-100 text-purple-700"><IoAlertCircleOutline size={24} /></div>
                        </div>
                        <div className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
                            <div><p className="text-gray-500 text-sm">Resolved Tickets</p><h2 className="text-3xl font-bold text-[#243447] mt-2">{tickets.filter(t => t.status === "Resolved").length}</h2></div>
                            <div className="p-4 rounded-xl bg-green-100 text-green-700"><IoCheckmarkCircleOutline size={24} /></div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <h2 className="text-lg font-bold text-[#243447] mb-5">Priority Overview</h2>
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="flex justify-between bg-gray-50 p-4 rounded-lg"><span>High Priority</span><span className="font-bold">{tickets.filter(t => t.priority === "High").length}</span></div>
                            <div className="flex justify-between bg-gray-50 p-4 rounded-lg"><span>Medium Priority</span><span className="font-bold">{tickets.filter(t => t.priority === "Medium").length}</span></div>
                            <div className="flex justify-between bg-gray-50 p-4 rounded-lg"><span>Low Priority</span><span className="font-bold">{tickets.filter(t => t.priority === "Low").length}</span></div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                        <div className="p-5 md:p-6 flex justify-between items-center">
                            <div><h2 className="text-lg font-bold text-[#243447]">Recent Tickets</h2><p className="text-sm text-gray-500 mt-1">Latest submitted support tickets.</p></div>
                            <Link to="/admin/tickets" className="text-[#244C76] font-semibold text-sm hover:underline">View All</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[700px]">
                                <thead className="bg-gray-50 text-gray-500 text-sm">
                                    <tr><th className="px-6 py-4">Ticket</th><th className="px-6 py-4">User</th><th className="px-6 py-4">Priority</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Date</th></tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {tickets.length > 0 ? tickets.slice(0, 5).map(ticket => (
                                        <tr key={ticket._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4"><p className="font-semibold text-[#243447]">{ticket.title}</p><p className="text-xs text-gray-400">#{ticket._id.slice(-6)}</p></td>
                                            <td className="px-6 py-4"><p className="text-sm">{ticket.user?.name || "Unknown"}</p><p className="text-xs text-gray-400">{ticket.user?.email}</p></td>
                                            <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${ticket.priority === "High" ? "bg-red-100 text-red-700" : ticket.priority === "Medium" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{ticket.priority}</span></td>
                                            <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${ticket.status === "Open" ? "bg-orange-100 text-orange-700" : ticket.status === "In Progress" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>{ticket.status}</span></td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    )) : <tr><td colSpan="5" className="text-center py-10 text-gray-500">No tickets found.</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminDashboard;
