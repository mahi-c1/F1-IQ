import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

const LoginPage = () => {
  const [inputs, setInputs] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext); // only store user info

  const handleChange = (event) => {
    const { name, value } = event.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
  
    try {
      // Prepare form data for OAuth2PasswordRequestForm
      const formData = new URLSearchParams();
      formData.append("username", inputs.username || "");
      formData.append("password", inputs.password || "");
  
      console.log("Sending login request with:", {
        username: inputs.username,
        password: inputs.password ? "***" : "",
      });
  
      const loginRes = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        credentials: "include",
        body: formData.toString(),
      });
  
      console.log("Login response status:", loginRes.status, loginRes.statusText);
      console.log("Login response headers:", Array.from(loginRes.headers.entries()));
  
      if (!loginRes.ok) {
        const errText = await loginRes.text();
        console.error("Login failed response body:", errText);
        setError(errText || "Login failed");
        return;
      }
  
      // Verify login
      console.log("Fetching /auth/verify-token...");
      const verifyRes = await fetch("http://localhost:8000/auth/verify-token", {
        method: "GET",
        credentials: "include",
      });
  
      console.log("Verify response status:", verifyRes.status, verifyRes.statusText);
      console.log("Verify response headers:", Array.from(verifyRes.headers.entries()));
  
      const data = await verifyRes.json();
      console.log("Verify response body:", data);
  
      if (data.valid) {
        setUser({ username: data.user });
        navigate("/");
      } else {
        console.error("Token verification failed:", data);
        setError("Login failed. Invalid credentials.");
      }
    } catch (err) {
      console.error("Login error caught:", err);
      setError("Login failed. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 dark:bg-gray-800 dark:border-gray-700">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex justify-center items-center">
            <div className="text-xl font-bold text-red-600">F1-IQ</div>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-white">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={inputs.username || ""}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-gray-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-white">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={inputs.password || ""}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-gray-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full text-white bg-red-500 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-400 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-red-500 dark:hover:bg-red-600 dark:focus:ring-red-600"
          >
            Login Now
          </button>

          <div className="text-sm font-medium text-gray-500 dark:text-gray-200">
            Not registered?{" "}
            <Link
              to="/EmailForm"
              className="ms-auto text-sm text-blue-500 hover:underline dark:text-blue-500"
            >
              Create Account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
