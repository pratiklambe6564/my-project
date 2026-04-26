import { useState } from "react";
import axios from "axios";

function Signup() {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        data
      );
      alert(res.data.message);
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-96">

        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <input
            className="p-3 border rounded-xl"
            placeholder="First Name"
            onChange={e => setData({...data, firstName: e.target.value})}
          />

          <input
            className="p-3 border rounded-xl"
            placeholder="Last Name"
            onChange={e => setData({...data, lastName: e.target.value})}
          />

          <input
            className="p-3 border rounded-xl"
            placeholder="Email"
            onChange={e => setData({...data, email: e.target.value})}
          />

          <input
            type="password"
            className="p-3 border rounded-xl"
            placeholder="Password"
            onChange={e => setData({...data, password: e.target.value})}
          />

          <button className="bg-indigo-600 text-white py-3 rounded-xl">
            Sign Up
          </button>

        </form>

        <p
          className="text-center mt-6 text-sm text-indigo-600 cursor-pointer"
          onClick={() => window.location="/login"}
        >
          Already have an account? Login
        </p>

      </div>
    </div>
  );
}

export default Signup;