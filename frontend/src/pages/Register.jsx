import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    age: "",
    email: "",
    gender: "",
    password: "",
    profile_url:""
  });

  const navigate=useNavigate()

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleForm = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://fullstack-app-3kh5.vercel.app/v1/register",
        formData,
      );
      setFormData({
        username: "",
        age: "",
        email: "",
        gender: "",
        password: "",
        profile_url:""
      });
      toast.success(data.message, { position: "top-center" });
      navigate("/login")
    } catch (error) {
      toast.error(error.message, { position: "top-center" });
    }
  };
  return (
    // <div
    //   className="min-h-screen flex items-center justify-center
    //   bg-slate-100 px-4 py-10"
    // >
    //   <div
    //     className="w-full max-w-lg bg-white rounded-2xl
    //     shadow-xl shadow-slate-200/60 p-8 sm:p-10"
    //   >
    //     {/* Header */}
    //     <div className="text-center mb-8">
    //       <div
    //         className="w-14 h-14 bg-blue-600 rounded-2xl
    //         flex items-center justify-center mx-auto mb-4
    //         shadow-lg shadow-blue-600/20"
    //       >
    //         <span className="text-white text-2xl font-bold">N</span>
    //       </div>

    //       <h1 className="text-3xl font-bold text-slate-900">Create Account</h1>

    //       <p className="text-slate-500 text-sm mt-2">
    //         Fill in your details to get started.
    //       </p>
    //     </div>

    //     {/* Form */}
    //     <form onSubmit={handleForm} className="space-y-5">
    //       {/* Username */}
    //       <div>
    //         <label
    //           className="block text-sm font-semibold
    //           text-slate-700 mb-2"
    //         >
    //           Username
    //         </label>

    //         <input
    //           type="text"
    //           name="username"
    //           value={formData.username}
    //           onChange={handleInput}
    //           placeholder="Enter your username"
    //           className="w-full px-4 py-3 rounded-xl
    //             border border-slate-200 bg-slate-50
    //             text-sm outline-none transition
    //             focus:bg-white focus:border-blue-500
    //             focus:ring-4 focus:ring-blue-500/10
    //             placeholder:text-slate-400"
    //         />
    //       </div>

    //       {/* Age and Gender */}
    //       <div className="grid grid-cols-2 gap-4">
    //         <div>
    //           <label
    //             className="block text-sm font-semibold
    //             text-slate-700 mb-2"
    //           >
    //             Age
    //           </label>

    //           <input
    //             type="number"
    //             name="age"
    //             value={formData.age}
    //             onChange={handleInput}
    //             placeholder="Enter age"
    //             className="w-full px-4 py-3 rounded-xl
    //               border border-slate-200 bg-slate-50
    //               text-sm outline-none transition
    //               focus:bg-white focus:border-blue-500
    //               focus:ring-4 focus:ring-blue-500/10
    //               placeholder:text-slate-400"
    //           />
    //         </div>

    //         <div>
    //           <label
    //             className="block text-sm font-semibold
    //             text-slate-700 mb-2"
    //           >
    //             Gender
    //           </label>

    //           <select
    //             defaultValue=""
    //             name="gender"
    //             value={formData.gender}
    //             onChange={handleInput}
    //             className="w-full px-4 py-3 rounded-xl
    //               border border-slate-200 bg-slate-50
    //               text-sm text-slate-600 outline-none
    //               transition focus:bg-white
    //               focus:border-blue-500
    //               focus:ring-4 focus:ring-blue-500/10"
    //           >
    //             <option value="" disabled>
    //               Select gender
    //             </option>
    //             <option value="male">Male</option>
    //             <option value="female">Female</option>
    //             <option value="other">Other</option>
    //             <option value="prefer-not-to-say">Prefer not to say</option>
    //           </select>
    //         </div>
    //       </div>

    //       {/* Email */}
    //       <div>
    //         <label
    //           className="block text-sm font-semibold
    //           text-slate-700 mb-2"
    //         >
    //           Email Address
    //         </label>

    //         <input
    //           type="email"
    //           name="email"
    //           value={formData.email}
    //           onChange={handleInput}
    //           placeholder="name@example.com"
    //           className="w-full px-4 py-3 rounded-xl
    //             border border-slate-200 bg-slate-50
    //             text-sm outline-none transition
    //             focus:bg-white focus:border-blue-500
    //             focus:ring-4 focus:ring-blue-500/10
    //             placeholder:text-slate-400"
    //         />
    //       </div>

    //       {/* Password */}
    //       <div>
    //         <label
    //           className="block text-sm font-semibold
    //           text-slate-700 mb-2"
    //         >
    //           Password
    //         </label>

    //         <input
    //           type="password"
    //           name="password"
    //           value={formData.password}
    //           onChange={handleInput}
    //           placeholder="Create a strong password"
    //           className="w-full px-4 py-3 rounded-xl
    //             border border-slate-200 bg-slate-50
    //             text-sm outline-none transition
    //             focus:bg-white focus:border-blue-500
    //             focus:ring-4 focus:ring-blue-500/10
    //             placeholder:text-slate-400"
    //         />

    //         <p className="text-xs text-slate-400 mt-2">
    //           Use at least 8 characters for better security.
    //         </p>
    //       </div>

    //       {/* Terms */}
    //       <div className="flex items-start gap-2">
    //         <input type="checkbox" className="mt-1 w-4 h-4 accent-blue-600" />

    //         <p className="text-sm text-slate-500">
    //           I agree to the{" "}
    //           <a href="#" className="text-blue-600 font-semibold">
    //             Terms & Conditions
    //           </a>{" "}
    //           and{" "}
    //           <a href="#" className="text-blue-600 font-semibold">
    //             Privacy Policy
    //           </a>
    //           .
    //         </p>
    //       </div>

    //       {/* Register Button */}
    //       <button
    //         className="w-full py-3.5 bg-blue-600
    //           hover:bg-blue-700 text-white rounded-xl
    //           font-semibold text-sm shadow-lg
    //           shadow-blue-600/20 transition-all
    //           active:scale-[0.99]"
    //       >
    //         Create Account
    //       </button>
    //     </form>

    //     {/* Footer */}
    //     <div className="text-center mt-7">
    //       <p className="text-sm text-slate-500">
    //         Already have an account?{" "}
    //         <a
    //           href="#"
    //           className="text-blue-600
    //           font-semibold hover:text-blue-700"
    //         >
    //           Sign in
    //         </a>
    //       </p>
    //     </div>
    //   </div>
    // </div>

    <div className="min-h-screen flex bg-slate-50">
      {/* Left Section */}
      <div
        className="hidden lg:flex w-1/2 bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500
    relative overflow-hidden items-center justify-center p-16"
      >
        <div
          className="absolute w-96 h-96 bg-blue-600/30
      rounded-full blur-3xl -top-20 -left-20"
        />

        <div
          className="absolute w-96 h-96 bg-indigo-500/20
      rounded-full blur-3xl bottom-0 right-0"
        />

        <div className="relative z-10 max-w-lg">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-16">
            <div
              className="w-11 h-11 rounded-xl bg-white text-pink-400
          flex items-center justify-center text-xl font-bold shadow-lg"
            >
              T
            </div>

            <Link to={"/"} className="text-white text-2xl font-bold">
              Time<span className="text-pink-300">Pass</span>
            </Link>
          </div>

          <h1
            className="text-5xl font-bold text-white
        leading-tight mb-6"
          >
            Your journey starts with a single connection.
          </h1>

          <p className="text-white text-lg leading-relaxed">
            Join TimePass and discover a world of new friendships, shared
            moments, exciting conversations, and unforgettable experiences.
          </p>

          {/* Community Card */}
          <div
            className="mt-12 p-6 rounded-2xl border
        border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <p className="text-slate-200 leading-relaxed">
              "Every great friendship starts with a hello. Create your account
              and make your moments count."
            </p>

            <div className="flex items-center gap-3 mt-5">
              <div
                className="w-10 h-10 rounded-full bg-white
            text-violet-500 flex items-center justify-center font-bold"
              >
                TP
              </div>

              <div>
                <p className="text-white text-sm font-semibold">
                  Time Pass Community
                </p>
                <p className="text-white/70 text-xs">
                  Share. Connect. Explore.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div
        className="flex w-full lg:w-1/2 items-center
    justify-center px-6 py-12"
      >
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div
              className="w-10 h-10 rounded-xl bg-gradient-to-br
          from-purple-600 to-pink-500 flex items-center
          justify-center text-white font-bold"
            >
              T
            </div>

            <span className="text-2xl font-bold text-slate-900">
              Time<span className="text-pink-500">Pass</span>
            </span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Create your account
            </h2>

            <p className="text-slate-500 mt-2">
              Join TimePass and start connecting with people.
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleForm} className="space-y-4">
            {/* Username */}
            <div>
              <label
                className="block text-sm font-semibold
            text-slate-700 mb-2"
              >
                Username <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInput}
                placeholder="Enter your username"
                className="w-full px-4 py-3.5 rounded-xl
              border border-slate-200 bg-white
              text-slate-900 text-sm outline-none
              transition placeholder:text-slate-400
              focus:border-purple-500 focus:ring-4
              focus:ring-purple-500/10"
              />
            </div>

            {/* Age and Gender */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-sm font-semibold
              text-slate-700 mb-2"
                >
                  Age <span className="text-red-500">*</span>
                </label>

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInput}
                  placeholder="Enter age"
                  className="w-full px-4 py-3.5 rounded-xl
                border border-slate-200 bg-white
                text-slate-900 text-sm outline-none
                transition placeholder:text-slate-400
                focus:border-purple-500 focus:ring-4
                focus:ring-purple-500/10"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold
              text-slate-700 mb-2"
                >
                  Gender <span className="text-red-500">*</span>
                </label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInput}
                  className="w-full px-3 py-3.5 rounded-xl
                border border-slate-200 bg-white
                text-slate-600 text-sm outline-none
                transition focus:border-purple-500
                focus:ring-4 focus:ring-purple-500/10"
                >
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                className="block text-sm font-semibold
            text-slate-700 mb-2"
              >
                Email address <span className="text-red-500">*</span>
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInput}
                placeholder="name@example.com"
                className="w-full px-4 py-3.5 rounded-xl
              border border-slate-200 bg-white
              text-slate-900 text-sm outline-none
              transition placeholder:text-slate-400
              focus:border-purple-500 focus:ring-4
              focus:ring-purple-500/10"
              />
            </div>

            {/* Password */}
            <div>
              <label
                className="block text-sm font-semibold
            text-slate-700 mb-2"
              >
                Password <span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInput}
                placeholder="Create a strong password"
                className="w-full px-4 py-3.5 rounded-xl
              border border-slate-200 bg-white
              text-slate-900 text-sm outline-none
              transition placeholder:text-slate-400
              focus:border-purple-500 focus:ring-4
              focus:ring-purple-500/10"
              />

              <p className="text-xs text-slate-400 mt-2">
                Use at least 8 characters for better security.
              </p>
            </div>

            {/* Profile_url  */}
            <div>
              <label
                className="block text-sm font-semibold
            text-slate-700 mb-2"
              >
                Profile URL <span className="font-light text-slate-400">(optional)</span>
              </label>

              <input
                type="url"
                name="profile_url"
                value={formData.profile_url}
                onChange={handleInput}
                placeholder="upload a profile img url"
                className="w-full px-4 py-3.5 rounded-xl
              border border-slate-200 bg-white
              text-slate-900 text-sm outline-none
              transition placeholder:text-slate-400
              focus:border-purple-500 focus:ring-4
              focus:ring-purple-500/10"
              />
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 accent-purple-600 rounded"
              />

              <p className="text-sm text-slate-500 leading-relaxed">
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="text-purple-600 font-semibold hover:text-pink-500"
                >
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="text-purple-600 font-semibold hover:text-pink-500"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r
            from-purple-600 to-pink-500 text-white
            py-3.5 rounded-xl font-semibold text-sm
            shadow-lg shadow-purple-600/20
            cursor-pointer hover:shadow-purple-600/30
            hover:scale-[1.01] active:scale-[0.99]
            transition-all"
            >
              Create your account
            </button>
          </form>

          {/* Sign In */}
          <p className="text-center text-sm text-slate-500 mt-8">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-600 font-semibold
            hover:text-pink-500 transition"
            >
              Sign in
            </Link>
          </p>

          {/* Footer */}
          <p className="text-center text-xs text-slate-400 mt-10">
            © 2026 Time Pass. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
