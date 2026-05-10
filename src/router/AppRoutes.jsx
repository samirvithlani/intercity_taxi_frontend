import { Login } from "../common/Login";
import { UserNavbar } from "../user/UserNavbar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";

const router = createBrowserRouter([

    {
        path:"/login",
        element:<Login></Login>
    },
    {
        path:"/signup",
        element:<h1>SIGNUP</h1>
    },
    {
        path:"/",
        element:<ProtectedRoutes>
            <UserNavbar></UserNavbar>
        </ProtectedRoutes>
    }


])
const AppRoutes = ()=>{
    return <RouterProvider router={router}></RouterProvider>
}
export default AppRoutes