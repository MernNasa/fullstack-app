import {createBrowserRouter} from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../components/dashboard/Dashboard"
import Protected_Route from "../protected-routes/Protected_Route"
import DashBoardHome from "../components/dashboard/dashboardHome/DashBoardHome"
import CreatePost from "../components/dashboard/createPost/CreatePost"
import AuthRoute from "../authroute/AuthRoute"
import EditPost from "../components/dashboard/editpost/EditPost"

 export const routes=createBrowserRouter([
    {
        path:"/",
        element:<AuthRoute><Home/></AuthRoute>
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/register",
        element:<Register/>
    },
    {
        path:"/dashboard",
        element:<Protected_Route>
            <Dashboard/>
        </Protected_Route>,
        children:[
            {
                path:"/dashboard",
                element:<DashBoardHome/>
            },
            {
                path:"/dashboard/createpost",
                element:<CreatePost/>
            },
            {
                path:"/dashboard/updatepost/:id",
                element:<EditPost/>
            }
        ]
    }
])