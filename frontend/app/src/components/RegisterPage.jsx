import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const RegisterPage = () => {
    const [inputs, setInputs] = useState({})
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const email = localStorage.getItem('email')

    const handleChange = (event) => {
        const name = event.target.name
        const value = event.target.value
        setInputs(values => ({...values, [name]: value}))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        if(!email) {
            setError("No email has been found")
            return
        }

        try {
          const response = await fetch('http://localhost:8000/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email,
              username: inputs.username,
              password: inputs.password,
              confirm_password: inputs.confirm_password,
            }),
          });
        
          if (!response.ok) {
            const errorData = await response.json();
            const firstError = errorData.detail?.[0]?.msg || 'Something went wrong';
            throw new Error(firstError);
          }
          
        
          localStorage.removeItem('email');
        
          console.log('Done Well');
          navigate('/login');
        } catch (err) {
          setError(err.message);
        }
        

    }
    
    return (
<div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
  <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
    <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">
      Create Your Account
    </h2>
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Username
        </label>
        <input
          type="text"
          name="username"
          id="username"
          value={inputs.username || ""}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Password
        </label>
        <input
          type="password"
          name="password"
          id="password"
          value={inputs.password || ""}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label htmlFor="confirm_password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Confirm Password
        </label>
        <input
          type="password"
          name="confirm_password"
          id="confirm_password"
          value={inputs.confirm_password || ""}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500"
          required
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}

      <button
        type="submit"
        className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-400"
      >
        Register New Account
      </button>
    </form>
  </div>
</div>

    )
}
        
export default RegisterPage