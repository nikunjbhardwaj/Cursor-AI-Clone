import { useState } from "react";

export default function login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setUser({ username, token: data.token });
      } else {
        alert(data.error || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#0d0f13]">
      <form
        onSubmit={handleLogin}
        className="bg-[#16191f] p-8 rounded-lg flex flex-col gap-4 w-80"
      >
        <h2 className="text-white text-xl font-bold text-center">Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-2 rounded bg-gray-800 text-white focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 rounded bg-gray-800 text-white focus:outline-none"
        />
        <button className="bg-indigo-600 hover:bg-indigo-500 p-2 rounded text-white font-medium">
          Login
        </button>
      </form>
    </div>
  );
}
