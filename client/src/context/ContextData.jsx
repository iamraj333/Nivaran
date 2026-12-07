import { createContext, useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";

export const ContextAPIData = createContext()

export function ContextProvider({ children }) {
    const [loading, setLoading] = useState(true)
    const [currentUser, setCurrentUser] = useState({
        role: '',
        user: ''
    })

    async function fetchUser() {
        setLoading(true)
        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/me`, {
                method: 'GET',
                credentials: 'include'
            })

            const data = await response.json()
            if (response.ok && data.user) {
                setCurrentUser({
                    role: data.role,
                    user: data.user
                })
            }
            else {
                setCurrentUser({
                    role: '',
                    user: ''
                })
            }
        }
        catch (e) {
            console.error("Server connection with Context API failed: ", e)
            setCurrentUser({
                role: '',
                user: ''
            })
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUser()
    }, [])

    async function logout() {
        try {
            const response=await fetch(`${import.meta.env.VITE_SERVER_URL}/logout`,{
                method:'POST',
                credentials:'include'
            })

            const data=await response.json()
            if(data.success){
                fetchUser()
                toast.success(data.success)
            }
            else{
                toast.error(data.error)
            }
        }
        catch (e) {
            console.error("Server connection for logout failed: ", e)
            return { error: "Logout Failed" }
        }
    }

    return (
        <ContextAPIData.Provider value={{ currentUser, fetchUser, loading,logout}}>
            {children}
        </ContextAPIData.Provider>
    )
}