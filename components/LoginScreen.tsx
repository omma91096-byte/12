import React, { useState, useTransition } from 'react';
import Spinner from './Spinner';
import HseLogoIcon from './icons/HseLogoIcon';
import AnimatedBackground from './AnimatedBackground';

interface LoginScreenProps {
    onLogin: (username: string, pass: string) => boolean;
    onSignup: (username: string, pass: string) => boolean;
}

const FormInput = ({ id, label, type, value, onChange, placeholder, required = true }) => (
    <div>
        <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <input
            type={type}
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            className="bg-gray-50 bg-opacity-80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-200 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 placeholder-gray-500 transition-all duration-300"
            placeholder={placeholder}
            required={required}
        />
    </div>
);


const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onSignup }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const toggleView = () => {
    startTransition(() => {
        setIsLoginView(!isLoginView);
        setError('');
        setUsername('');
        setPassword('');
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate network delay
    setTimeout(() => {
        let success = false;
        if (isLoginView) {
            success = onLogin(username, password);
            if (!success) setError('Invalid username or password.');
        } else {
            if (username && password) {
                success = onSignup(username, password);
                if(!success) setError('Username is already taken.');
            } else {
                setError('Please fill in username and password.');
            }
        }
        if (!success) setIsLoading(false);
        // On success, the parent component will handle the view change.
    }, 1000);
  };
  
  const formKey = isLoginView ? 'login' : 'signup';

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4 overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-md p-8 space-y-6 rounded-2xl shadow-2xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg border border-gray-200 dark:border-gray-700">
        <div className="text-center flex flex-col items-center">
            <HseLogoIcon className="w-20 h-20 text-gray-800 dark:text-gray-200 mb-4 opacity-90" />
            <h1 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 tracking-wider">SCOP</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">HSE Department</p>
        </div>
        
        <form key={formKey} onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          <FormInput id="username" label="Username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" />
          <FormInput id="password" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

          <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-300 disabled:bg-green-800 flex items-center justify-center"
              >
                {isLoading ? <Spinner /> : (isLoginView ? 'Sign In' : 'Create Account')}
              </button>
          </div>
        </form>

        <p className="text-sm font-light text-center text-gray-600 dark:text-gray-400">
          {isLoginView ? "Don’t have an account yet? " : "Already have an account? "}
          <button onClick={toggleView} className="font-medium text-green-600 hover:underline">
            {isLoginView ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;