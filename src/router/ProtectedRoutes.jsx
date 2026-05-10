import { Navigate, Outlet } from "react-router-dom"
import { useState, useEffect } from "react"

const ProtectedRoutes = ({ children }) => {
    const [isLogin, setisLogin] = useState(false)
    const [isLoading, setisLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem("token")

        
        if (token) {
            setisLogin(true)
        } else {
            setisLogin(false)
        }
        setisLoading(false)
    }, [])

    // Move the loading check outside of the useEffect to correctly block rendering
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-gray-600 font-medium animate-pulse">Verifying access...</p>
            </div>
        )
    }

    if (isLogin) {
        // Return children if used as a wrapper, or Outlet if used as a layout route
        return children ? children : <Outlet />
    } else {
        // Redirect to login if not authenticated
        return <Navigate to="/login" replace />
    }
}

export default ProtectedRoutes;