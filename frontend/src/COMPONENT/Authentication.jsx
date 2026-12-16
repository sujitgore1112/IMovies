
import React, { useState } from 'react'
import './Authentication.css'

function Authentication() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p>
          {isLogin
            ? 'Login to your IMovies account'
            : 'Register to get started with IMovies'}
        </p>

        {!isLogin && (
          <input type="text" placeholder="Full Name" />
        )}

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button className="auth-btn">
          {isLogin ? 'Sign In' : 'Sign Up'}
        </button>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? ' Sign Up' : ' Sign In'}
          </span>
        </p>
      </div>
    </div>
  )
}

export default Authentication
