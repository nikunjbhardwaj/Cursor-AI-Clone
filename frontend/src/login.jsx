import { useState } from "react";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isSignup ? "signup" : "login";

    try {
      const res = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        if (!isSignup) {
          setUser({ username, token: data.token });
        } else {
          alert("Signup successful! You can now login.");
          setIsSignup(false);
        }
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#0d0f13]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#16191f] p-8 rounded-lg flex flex-col gap-4 w-80"
      >
        <h2 className="text-white text-xl font-bold text-center">
          {isSignup ? "Sign Up" : "Login"}
        </h2>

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
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <p className="text-gray-400 text-sm text-center mt-2">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            className="text-indigo-400 cursor-pointer"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>
      </form>
    </div>
  );
}
