import { useState } from "react";
import { useNavigate } from "react-router-dom";

const EmailForm = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError("Please enter a valid email address.");
      return;
    }
    
    try {
        const response = await fetch('http://localhost:8000/auth/send-verification', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({email})
        })
        
        if (!response.ok) {
            const error_mssg = await response.json();
            // Extract the first error message from the response
            const error_mssg_parsed = error_mssg.detail
            setError(error_mssg_parsed || "Failed to send verification email");
            return;
        }
        
        localStorage.setItem('email', email)
        navigate('/CodeForm');

    } catch (err) {
        setError(`Something went wrong: ${err.message}`);
        console.error(err);
    }

  };

  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-red-50 via-zinc-100 to-red-100 dark:bg-gradient-to-br dark:from-gray-950 dark:via-black dark:to-red-950 px-4">
  <div className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-lg p-6">
    
    {/* Logo and Brand Name */}
    <div className="flex flex-col items-center mb-6">
      <h1 className="text-3xl font-extrabold text-red-700 dark:text-red-200 tracking-wide">Register</h1>
    </div>


    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email" className="block mb-2 text-xl font-medium text-gray-800 dark:text-red-100 pb-4">
        Email Address
      </label>

      <div className="relative mb-4">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
          <svg className="w-4 h-4 text-red-500 dark:text-red-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
            <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z"/>
            <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z"/>
          </svg>
        </div>

        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-red-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm rounded-lg block w-full ps-10 p-2.5 transition-all duration-300"
          placeholder="Enter your email address"
          required
        />
      </div>

      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      <button
        type="submit"
        className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-4 focus:ring-red-500 shadow-md"
      >
        Continue
      </button>
    </form>
  </div>
</div>


  );
};

export default EmailForm;
