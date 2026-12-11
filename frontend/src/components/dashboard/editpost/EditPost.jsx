
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const EditPost = () => {
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
    const navigate=useNavigate()
    const {id}=useParams();

 
  const [formData, setFormData] = useState("");

  const [captionInput, setCaptionInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const postData = {
      ...formData,
      caption: captionInput
        .split(/\s+/)
        .filter((tag) => tag.trim() !== ""),
    };

    console.log("Post Data:", postData);

    try {
        const {data}= await axios.put(`https://fullstack-app-3kh5.vercel.app/posts/updatepost/${id}`,postData,{headers:{Authorization:`Bearer ${token}`}})
        toast.success(data.message,{position:"top-center"})
        navigate("/dashboard")
    } catch (error) {
        console.log(error);
        toast.error("Failed to post")
    }
  };

   const fetchCurrentPost=async () => {
        const {data}=await axios.get(`https://fullstack-app-3kh5.vercel.app/posts/onepost/${id}`,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
        setFormData({...data.post})
        console.log(data.post);
        setCaptionInput(data.post.caption.join(" "))
    }

    useEffect(()=>{
        fetchCurrentPost()
    },[])







  return (
    <div className="min-h-screen ms-44 bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">
            Edit Post
          </h2>

          <span className="text-pink-600 font-semibold text-sm">
            Instagram Style
          </span>
        </div>

        <div className="grid md:grid-cols-2">

          {/* Left Side - Form */}
          <div className="p-6">

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Post Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter post title"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter location"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Paste image URL"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                  required
                />
              </div>

              {/* Caption */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Caption / Hashtags
                </label>

                <textarea
                  rows="4"
                  value={captionInput}
                  onChange={(e) => setCaptionInput(e.target.value)}
                  placeholder="Write hashtags..."
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400 resize-none"
                />

                <p className="text-xs text-gray-400 mt-1">
                  Separate hashtags using spaces.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Edit Post
              </button>

            </form>
          </div>

          {/* Right Side - Preview */}
          <div className="bg-gray-50 p-6 flex items-center justify-center">

            <div className="w-full max-w-sm bg-white rounded-xl shadow-md overflow-hidden">

              {/* Preview Header */}
              <div className="flex items-center gap-3 p-4">

                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-bold text-sm">
                    U
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    your_username
                  </p>

                  <p className="text-xs text-gray-500">
                    {formData.location || "Add location"}
                  </p>
                </div>

                <span className="ml-auto text-xl">•••</span>
              </div>

              {/* Post Image */}
              <div className="aspect-square bg-gray-200">
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt="Post preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400">
                    Image preview
                  </div>
                )}
              </div>

              {/* Post Details */}
              <div className="p-4">

                <div className="flex gap-4 text-2xl mb-3">
                  <span>♡</span>
                  <span>◯</span>
                  <span>➤</span>
                  <span className="ml-auto">♡</span>
                </div>

                <p className="font-semibold text-sm mb-2">
                  {formData.title}
                </p>

                <p className="text-sm text-gray-600 leading-6">
                  {captionInput.split(/\s+/).map((tag, index) => (
                    <span key={index} className="text-blue-600 mr-1">
                      {tag}
                    </span>
                  ))}
                </p>

                <p className="text-xs text-gray-400 mt-3">
                  View all comments
                </p>

                <p className="text-[10px] text-gray-400 mt-2 uppercase">
                  Just now
                </p>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EditPost;
