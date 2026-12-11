
import RightSidebar from "../RightSidebar";
import Stories from "../Stories";
import { useEffect ,useState} from "react";
import axios from "axios";
import PostCard from "../PostCard";
import { toast } from "react-toastify";
const DashBoardHome = () => {
  const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
  const [posts, setPosts] = useState([]);
  const fetchAllPost = async () => {
    try {
      const { data } = await axios.get("https://fullstack-app-3kh5.vercel.app/posts/allpost", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setPosts(data.userPost.reverse());
    } catch (error) {
      toast.error("something went wrong",{position:"top-center"})
    }
  };
  useEffect(() => {
    fetchAllPost();
  }, []);

  const onDelete=async (id) => {
     try {
      const {data}= await axios.delete(`https://fullstack-app-3kh5.vercel.app/posts/deletepost/${id}`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      toast.success(data.message,{position:"top-center"})
      fetchAllPost()
     } catch (error) {
      toast.error("something went wrong",{position:"top-center"})
     }
  }

  return (
    <>
      {/* Main Content */}
      <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-[1250px] mx-auto flex gap-8 ">
          {/* Feed */}
          <section className="w-full max-w-[820px] mx-auto xl:mx-0 ">
            {/* Welcome */}
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-slate-900">
                Welcome to TimePass 👋
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                See what's happening in your community today.
              </p>
            </div>

            {/* Stories */}
            <Stories />

            {/* Feed Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-800">Your Feed</h2>

              <button className="text-sm font-semibold text-purple-600">
                For you ▼
              </button>
            </div>

            {/* Posts */}
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onDelete={onDelete} />
            ))}

            <div className="text-center py-8">
              <p className="text-sm text-slate-400">You're all caught up! 💜</p>
            </div>
          </section>

          {/* Right Sidebar */}
          <RightSidebar />
        </div>
      </main>
    </>
  );
};

export default DashBoardHome;
