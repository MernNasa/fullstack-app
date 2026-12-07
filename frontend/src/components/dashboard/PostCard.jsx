import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Send,
  Trash2,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
const PostCard = ({ post,onDelete  }) => {

  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/dashboard/updatepost/${post.id}`);
    setShowMenu(false);
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (confirmDelete) {
      onDelete(post.id);
    }

    setShowMenu(false);
  };


  return (
    <article
      className="bg-white rounded-2xl border border-slate-100
      mb-6 overflow-hidden"
    >
      {/* Post Header */}
      {/* <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={post.user_profile}
            alt={post.name}
            className="w-11 h-11 rounded-full object-cover"
          />

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              {post.username}
            </h3>
            <p className="text-xs text-slate-400">{post.location}</p>
          </div>
        </div>

        <button className="text-slate-500 hover:text-purple-600">
          <MoreHorizontal size={23} />
        </button>
      </div> */}
          <div className="flex items-center justify-between p-4">

      <div className="flex items-center gap-3">
        <img
          src={post.user_profile}
          alt={post.name}
          className="w-11 h-11 rounded-full object-cover"
        />

        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {post.username}
          </h3>
          <p className="text-xs text-slate-400">
            {post.location}
          </p>
        </div>
      </div>

      {/* Three dots menu */}
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="text-slate-500 hover:text-purple-600 cursor-pointer"
        >
          <MoreHorizontal size={23} />
        </button>

        {showMenu && (
          <div className="absolute right-0 top-8 z-50 w-36 bg-white rounded-lg shadow-lg border border-gray-100 py-2">

            {/* Edit option */}
            <button
              onClick={handleEdit}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
            >
              <Pencil size={16} />
              Edit
            </button>

            {/* Delete option */}
            <button
              onClick={handleDelete}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50"
            >
              <Trash2 size={16} />
              Delete
            </button>

          </div>
        )}
      </div>
    </div>

      {/* Post Image */}
      <div className="bg-slate-100">
        <img
          src={post.image}
          alt="Post"
          className="w-full aspect-square object-contain"
        />
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <button className="text-slate-700 hover:text-pink-500 transition">
              <Heart size={24} />
            </button>

            <button className="text-slate-700 hover:text-purple-600">
              <MessageCircle size={24} />
            </button>

            <button className="text-slate-700 hover:text-purple-600">
              <Send size={23} />
            </button>
          </div>

          <button className="text-slate-700 hover:text-purple-600">
            <Bookmark size={23} />
          </button>
        </div>

        {/* Likes */}
        <p className="text-sm font-bold text-slate-800 mb-2">
          {post.likes} likes
        </p>

        {/* Caption */}
        <p className="text-sm text-slate-700">
          <span className="font-bold mr-2 text-xl">{post.title}</span> <br />
          {post.caption}
        </p>

        {/* Comments */}
        <button className="text-sm text-slate-400 mt-2">{post.comments}</button>

        <p className="text-[11px] text-slate-400 mt-3 uppercase">{post.time}</p>

        {/* Add Comment */}
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-100">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 text-sm outline-none bg-transparent"
          />

          <button className="text-sm font-semibold text-purple-600">
            Post
          </button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
