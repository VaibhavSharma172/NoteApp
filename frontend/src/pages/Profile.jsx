import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/profile/get", {
          withCredentials: true,
        });
        console.log(response.data);

        setProfile(response.data.profile);
      } catch (err) {
        console.error("Profile error:", err);

        setError(err.response?.data?.message || "Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-500 text-lg">Loading profile...</div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-md rounded-xl px-8 py-6">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    );
  }
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-lg">Profile not found</p>
      </div>
    );
  }
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="relative h-72 overflow-hidden bg-linear-to-r from-pink-500 via-fuchsia-500 to-orange-400"></div>
//       <div className="bg-pink-300 h-[60vh]">bottom</div>
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-3/4 h-3/4 shadow-lg rounded">
//         <div className="absolute left-1/2 -top-20 -translate-x-1/2">
//           <div className="w-60 h-60 rounded-full bg-white p-2 shadow-lg">
//             <img
//               src={profile.image}
//               alt="Profile"
//               className="w-full h-full object-cover rounded-full"
//             />
//           </div>
//         </div>
//         <div className="pt-40 pb-10 px-6 text-center">
//           {/* Username */}
//           <h1 className="text-3xl font-bold text-gray-800">
//             {profile.username}
//           </h1>

//           {/* Address */}
//           <p className="mt-2 text-gray-500 text-sm">{profile.address}</p>

//           {/* Profile details */}
//           <div className="mt-6 flex flex-col items-center gap-2 text-gray-600">
//             <div className="flex items-center gap-2">
//               <span className="font-medium text-gray-700">Age</span>
//               <span className="text-gray-400">•</span>
//               <span>{profile.age}</span>
//             </div>

//             <div className="flex items-center gap-2">
//               <span className="font-medium text-gray-700">Contact</span>
//               <span className="text-gray-400">•</span>
//               <span>{profile.contact}</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )

 return (
    <div className="min-h-screen bg-gray-100">
      {/* Top */}
      <div className="h-64 sm:h-72 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-orange-400"></div>
      {/* Main content */}
      <main className="px-4 sm:px-6 pb-12">
        <div className="relative max-w-3xl mx-auto">
          {/*Card */}
          <div className="relative -mt-24 sm:-mt-28 bg-white rounded-2xl shadow-xl pt-28 sm:pt-32 pb-10 px-6 sm:px-10">
            {/* Avatar */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-white p-2 shadow-xl">
                <img
                  src={profile.image}
                  alt={profile.username}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
                {profile.username}
              </h1>
              <p className="mt-2 text-gray-500">
                Location :  {profile.address}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-400">Age</p>
                  <p className="mt-1 text-lg font-semibold text-gray-700">
                    {profile.age}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-400">Contact</p>
                  <p className="mt-1 text-lg font-semibold text-gray-700 break-all">
                    {profile.contact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;