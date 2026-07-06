import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CodeForm = () => {
    const [code, setCode] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const email = localStorage.getItem('email')
    
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!email) {
            setError('Missing email. Please restart the verification process.');
            return null;
        }
        
        if (code.length !== 6) {
            setError('Invalid code: Must be exactly 6 digits');
            return;
        } else if (!/^\d+$/.test(code)) {
            setError('Invalid code: Must contain only numbers');
            return;
        }
        
        try {
            const response = await fetch('http://localhost:8000/auth/verify_code', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, code })
              });
              
            
            if(!response.ok) {
                throw new Error("Failed to verify the code")
            }

            navigate('/register')
        
        } catch (err) {
            setError(`Invalid code: ${err}`)
        }

        
    }
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
        <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">Register</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
            Enter your email to begin the registration process.
          </p>
  
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="code" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Verification Code
            </label>
            <div className="relative mb-4">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
                  <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z"/>
                  <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z"/>
                </svg>
              </div>
              <input
                type="text"
                pattern="\d{6}"
                inputMode="numeric"
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Insert Code Here:"
                required
              />
            </div>
  
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
  
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-200"
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    )
}

export default CodeForm;