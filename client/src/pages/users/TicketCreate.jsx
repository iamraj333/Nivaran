
import { useState } from 'react'
import { toast } from 'react-toastify'
import Navbar from '../../components/Navbar'
import { useNavigate } from 'react-router-dom';

const TicketCreate = () => {
    const navigate = useNavigate();
    const [ticketData, setTicketData] = useState({
        title: '',
        description: '',
        priority: 'Medium'
    })
    const [ticketLoading, setTicketLoading] = useState(false)

    const handleChange = (e) => {
        setTicketData({
            ...ticketData,
            [e.target.name]: e.target.value
        })
    }

    //Ticket creation function
    const handleSubmit = async (e) => {
        e.preventDefault()
        setTicketLoading(true)
        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/ticket/create`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(ticketData)
            })

            const data = await response.json()
            if (data.success) {
                toast.success(data.success)
                navigate("/user/dashboard")
            }
            else {
                toast.error(data.error)
            }
            setTicketData({
                title: '',
                description: '',
                priority: 'Medium'
            })
        } catch (error) {
            toast.error('Something went wrong')
        } finally {
            setTicketLoading(false)
        }
    }

    return (

        <>
            <Navbar />
            <div className="min-h-screen bg-white flex justify-center items-center px-6 py-16">
                <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-xl p-8 md:p-10">
                    <button type="button" onClick={() => navigate(-1)} className=" cursor-pointer flex items-center gap-2 text-sm font-semibold text-[#244C76] hover:text-[#193B60] mb-6 transition">
                        ← Back
                    </button>
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-widest text-[#55799C]">Support Request</p>
                        <h1 className="text-3xl font-bold text-[#243447] mt-3">Create New Ticket</h1>
                        <p className="text-gray-500 leading-7 mt-3">Describe your issue and our support team will assist you in finding a resolution.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-[#243447] mb-2">Ticket Title</label>
                            <input type="text" name="title" value={ticketData.title} onChange={handleChange} placeholder="Enter your issue title" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#243447] outline-none transition focus:border-[#244C76] focus:ring-2 focus:ring-[#244C76]/10" />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#243447] mb-2">Description</label>
                            <textarea name="description" value={ticketData.description} onChange={handleChange} placeholder="Explain your issue in detail..." rows="5" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#243447] outline-none resize-none transition focus:border-[#244C76] focus:ring-2 focus:ring-[#244C76]/10" />
                            <p className="text-xs text-gray-400 mt-2">Please provide enough details to help us understand your issue.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#243447] mb-2">Priority</label>
                            <select name="priority" value={ticketData.priority} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#243447] bg-white outline-none transition focus:border-[#244C76] focus:ring-2 focus:ring-[#244C76]/10">
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>

                        <div className="pt-2">
                            <button type="submit" disabled={ticketLoading} className="w-full bg-[#244C76] hover:bg-[#1B3B5D] text-white font-semibold py-3 rounded-lg transition disabled:opacity-50">
                                {ticketLoading ? 'Creating Ticket...' : 'Submit Ticket'}
                            </button>
                            <p className="text-center text-xs text-gray-400 mt-4">Nivaran — From problems to solutions.</p>
                        </div>
                    </form>
                </div>
            </div>
        </>

    )
}

export default TicketCreate
