import { Eye, EyeOff, User } from 'lucide-react';
import React, { useState } from 'react';

const SOCIAL_PROVIDERS = [
  {
    id: 'google',
    label: 'Google',
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
        <path d="M12.0003 20.45c4.6667 0 8.45-3.7833 8.45-8.45 0-4.6667-3.7833-8.45-8.45-8.45-4.6667 0-8.45 3.7833-8.45 8.45 0 4.6667 3.7833 8.45 8.45 8.45Z" fill="#fff" fillOpacity="0" stroke="none"></path>
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
      </svg>
    )
  },
  {
    id: 'apple',
    label: 'Apple',
    icon: (
      <svg aria-hidden="true" className="h-5 w-5 text-[#0d141b] dark:text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.135 6.056c-0.136 0-0.262-0.01-0.378-0.03-0.038-0.007-0.076-0.012-0.114-0.016 0.033-0.005 0.066-0.009 0.1-0.013 0.134 0.004 0.26 0.027 0.392 0.06 1.458 0.36 2.656 1.343 3.303 2.684-0.893-0.41-1.89-0.642-2.94-0.642-3.86 0-7 3.14-7 7s3.14 7 7 7c3.158 0 5.814-2.106 6.69-5.01-1.294 1.83-3.414 3.01-5.79 3.01-3.86 0-7-3.14-7-7 0-2.31 1.12-4.38 2.86-5.7 1.05-.79 2.35-1.26 3.76-1.26 0.05 0 0.098 0.002 0.147 0.005-0.013-0.003-0.026-0.006-0.04-0.008z"></path>
        <path d="M16.3 3.3c-0.6 0-1.1 0.2-1.5 0.7s-0.6 1-0.5 1.6c0.6 0 1.2-0.2 1.6-0.7 0.4-0.5 0.6-1.1 0.5-1.6 0-0.1 0-0.1 0-0.1-0.1 0-0.1 0-0.1 0.1z"></path>
      </svg>
    )
  }
];

export default function Login() {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-[#0d141b] dark:text-gray-100 min-h-screen flex flex-col">
      {/* Main Layout Container */}
      <div className="flex flex-1 min-h-screen w-full">
        {/* Left Column: Lifestyle Image (Hidden on small screens) */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-700" 
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDV4qJ-VeDeELo8E1d7rVbg3b_onkcDVPhxaKjDm-RZOnowTYxX51YBPJ6vB8vcDYlwYahUDwC0wcG0NSpGYpXe7OE-xiP1YYSQ222QjyA-4XHjWhQ8vejNe5Vdo4zZ93ImibekCVSmqJybaXSRuOwrtGyp5K0r-D98mpLdlGR9VC63BO9Q9JtbQMZPjjgmX8vFtheGQ4iRMiE14drOEF9jhlJZh5SblhzeA-g0y832_tPGVvgJJpMrm9L2OHmFi0k5oYO95-ywRtI')` }}
          >
            <div className="absolute inset-0 bg-black/10"></div> {/* Subtle overlay */}
          </div>
        </div>

        {/* Right Column: Authentication Form */}
        <div className="-mt-3 flex-1 flex flex-col items-center justify-start sm:justify-center p-6 sm:p-12 lg:p-24 w-full lg:w-1/2 bg-white dark:bg-[#1a2430] relative">
          <div className="w-full max-w-md space-y-8">
            {/* Toggle between Sign In / Create Account */}
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg inline-flex w-full">
                <label 
                  className={`cursor-pointer flex-1 text-center py-2 px-4 rounded-md transition-all duration-200 font-medium text-sm 
                    ${authMode === 'signin' 
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-[#137fec]' 
                      : 'text-gray-500 dark:text-gray-400'}`}
                  onClick={() => setAuthMode('signin')}
                >
                  <input 
                    name="auth_mode" 
                    type="radio" 
                    value="signin" 
                    className="hidden" 
                    checked={authMode === 'signin'}
                    readOnly
                  />
                  <span>Sign In</span>
                </label>
                <label 
                  className={`cursor-pointer flex-1 text-center py-2 px-4 rounded-md transition-all duration-200 font-medium text-sm 
                    ${authMode === 'signup' 
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-[#137fec]' 
                      : 'text-gray-500 dark:text-gray-400'}`}
                  onClick={() => setAuthMode('signup')}
                >
                  <input 
                    name="auth_mode" 
                    type="radio" 
                    value="signup" 
                    className="hidden"
                    checked={authMode === 'signup'}
                    readOnly
                  />
                  <span>Create Account</span>
                </label>
              </div>
            </div>

            {/* Page Heading */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-[#0d141b] dark:text-white mb-2">
                {authMode === 'signin' ? 'Welcome back' : 'Create an account'}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Enter your details to manage your lifestyle essentials.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-gray-300 mb-1.5" htmlFor="email">Email Address</label>
                <div className="relative">
                  <input 
                    className="block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-[#137fec]/20 focus:border-[#137fec] px-4 py-3 text-base placeholder-gray-400 transition-colors" 
                    id="email" 
                    placeholder="you@example.com" 
                    type="email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-sm font-medium text-[#0d141b] dark:text-gray-300" htmlFor="password">Password</label>
                </div>
                <div className="relative">
                  <input 
                    className="block w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-[#137fec]/20 focus:border-[#137fec] px-4 py-3 text-base placeholder-gray-400 transition-colors" 
                    id="password" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                  />
                  <button 
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="flex justify-end">
                <a className="text-sm font-medium text-[#137fec] hover:text-[#137fec]/80 transition-colors" href="#">Forgot Password?</a>
              </div>

              {/* Submit Button */}
              <button 
                className="flex w-full justify-center items-center rounded-lg bg-[#137fec] px-3 py-3.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137fec] transition-all duration-200" 
                type="submit"
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative mt-8">
              <div aria-hidden="true" className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white dark:bg-[#1a2430] px-2 text-sm text-gray-500 dark:text-gray-400">Or continue with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-1 gap-3 mt-6">
                <button 
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-white dark:bg-gray-800 px-3 py-2.5 text-sm font-medium text-[#0d141b] dark:text-white shadow-sm ring-1 ring-inset ring-gray-200 dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" 
                  type="button"
                >
                  <User />
                  <span className="text-sm">Sign in as Guest</span>
                </button>
            </div>

            <p className="mt-8 text-center text-xs text-gray-500 dark:text-gray-400">
              By continuing, you agree to our{' '}
              <a className="font-medium text-[#137fec] hover:underline" href="#">Terms of Service</a>
              {' '}and{' '}
              <a className="font-medium text-[#137fec] hover:underline" href="#">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
