import { Settings,Home,Search,Compass,MessageCircle,Heart ,PlusSquare,User, LogOut} from 'lucide-react';
import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Sidebar = () => {
    const navItems = [
    { icon: Home, label: "Home",  link:"/dashboard"},
    { icon: Search, label: "Search" ,link:"/dashboard/search"},
    { icon: Compass, label: "Explore" ,link:"/dashboard/explore"},
    { icon: MessageCircle, label: "Messages" ,link:"/dashboard/message"},
    { icon: Heart, label: "Notifications" ,link:"/dashboard/notification"},
    { icon: PlusSquare, label: "Create Post",link:"/dashboard/createpost" },
    { icon: User, label: "Profile",link:"/dashboard/profile" },
  ];
  const navigate=useNavigate()
  const handleLogout=()=>{
      localStorage.removeItem("JWT_TOKEN")
      toast.success("Logout successfully")
      navigate("/")
  }
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64
      bg-white border-r border-slate-100 px-6 py-8 flex-col z-30">

      <Link to="/" className="text-3xl font-bold mb-12">
        Time<span className="text-pink-500">Pass</span>
      </Link>

      <nav className="space-y-3">
        {navItems.map((item) => (
          <NavLink
          to={item.link}
            key={item.label}
            className={`w-full flex items-center gap-4 px-4 py-3.5
              rounded-xl text-sm font-medium transition
              ${item.active
                ? "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-purple-600"}`}
          >
            <item.icon size={21} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <button className="flex items-center gap-4 px-4 py-3.5
          text-slate-600 hover:bg-slate-50 rounded-xl w-full">
          <Settings size={21} />
          <span className="text-sm font-medium">Settings</span>
        </button>
        <button onClick={handleLogout} className="flex items-center gap-4 px-4 py-3.5
          text-white bg-rose-400 rounded-xl w-full cursor-pointer">
          <LogOut size={21} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar