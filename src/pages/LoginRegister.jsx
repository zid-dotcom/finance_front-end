// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { login,register } from '../services/AllApi';

// // Logo / illustration you uploaded earlier (local path)
// const logoPath = '/mnt/data/8ef0e2b9-1ef2-4769-a5f7-364f90e6bcc0.png';

// export default function LoginRegister() {
//   const nav = useNavigate();
//   const [mode, setMode] = useState('login'); // 'login' | 'register'
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // shared fields
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // register-only fields
//   const [name, setName] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const switchTo = (m) => {
//     setError(null);
//     setMode(m);
//   };

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError(null);
//     if (loading) return;

//     // basic validation
//     if (!email || !password) {
//       setError('Please provide email and password.');
//       return;
//     }

//     if (mode === 'register') {
//       if (!name) {
//         setError('Please enter your name.');
//         return;
//       }
//       if (password !== confirmPassword) {
//         setError('Passwords do not match.');
//         return;
//       }
//     }

//     setLoading(true);

//     try {
//       if (mode === 'login') {
//         const res = await login({ email, password });
//         // expected: res = { token, user } or similar. store token safely
//         const token = res?.token || res?.accessToken || res?.data?.token;
//         if (token) localStorage.setItem('token', token);
//         // navigate to dashboard or home
//         nav('/dashboard');
//       } else {
//         const res = await register({ name, email, password });
//         // if backend returns token on register, save and redirect
//         const token = res?.token || res?.accessToken || res?.data?.token;
//         if (token) localStorage.setItem('token', token);
//         // after register either go to dashboard or switch to login
//         if (token) nav('/dashboard');
//         else {
//           // show success and switch to login
//           setMode('login');
//           setError('Registration successful. Please login.');
//         }
//       }
//     } catch (err) {
//       // axios error handling
//       const msg = err?.response?.data?.message || err?.message || 'Something went wrong';
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
//       <div className="max-w-md w-full bg-white shadow-lg rounded-2xl border border-slate-100 overflow-hidden">
//         <div className="p-6">
//           <div className="flex items-center gap-3">
//             <img src={logoPath} alt="logo" className="w-12 h-12 rounded-lg object-cover" />
//             <div>
//               <h2 className="text-xl font-semibold">{mode === 'login' ? 'Sign in to Raynott' : 'Create your Raynott account'}</h2>
//               <p className="text-sm text-slate-500">{mode === 'login' ? 'Welcome back — enter your details below.' : 'Join Raynott — it takes a minute.'}</p>
//             </div>
//           </div>

//           <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//             {mode === 'register' && (
//               <div>
//                 <label className="text-sm font-medium text-slate-700">Full name</label>
//                 <input
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="mt-1 block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-sky-200"
//                   placeholder="Your full name"
//                 />
//               </div>
//             )}

//             <div>
//               <label className="text-sm font-medium text-slate-700">Email</label>
//               <input
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 type="email"
//                 className="mt-1 block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-sky-200"
//                 placeholder="you@example.com"
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">Password</label>
//               <input
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 type="password"
//                 className="mt-1 block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-sky-200"
//                 placeholder="Enter a secure password"
//               />
//             </div>

//             {mode === 'register' && (
//               <div>
//                 <label className="text-sm font-medium text-slate-700">Confirm password</label>
//                 <input
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   type="password"
//                   className="mt-1 block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-sky-200"
//                   placeholder="Repeat password"
//                 />
//               </div>
//             )}

//             {error && <div className="text-sm text-red-600">{error}</div>}

//             <button
//               type="submit"
//               disabled={loading}
//               className={`w-full py-3 rounded-xl text-white font-semibold ${loading ? 'bg-sky-300' : 'bg-sky-500 hover:bg-sky-600'}`}>
//               {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
//             </button>
//           </form>

//           <div className="mt-4 text-center text-sm text-slate-500">
//             {mode === 'login' ? (
//               <>
//                 Don’t have an account?{' '}
//                 <button onClick={() => switchTo('register')} className="text-sky-500 font-medium">Create one</button>
//               </>
//             ) : (
//               <>
//                 Already have an account?{' '}
//                 <button onClick={() => switchTo('login')} className="text-sky-500 font-medium">Sign in</button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// // src/pages/Login.jsx  (or put in the same file you use; update import path if needed)
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { login, register } from '../services/AllApi'; // <- make sure this path is correct

// const logoPath = '/mnt/data/8ef0e2b9-1ef2-4769-a5f7-364f90e6bcc0.png';

// export default function LoginRegister() {
//   const nav = useNavigate();
//   const [mode, setMode] = useState('login'); // 'login' | 'register'
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [debug, setDebug] = useState(null); // show raw response for debugging

//   // fields
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [name, setName] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const switchTo = (m) => {
//     setError(null);
//     setDebug(null);
//     setMode(m);
//   };

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError(null);
//     setDebug(null);
//     if (loading) return;

//     if (!email || !password) {
//       setError('Provide email and password.');
//       return;
//     }
//     if (mode === 'register' && (!name || password !== confirmPassword)) {
//       setError(!name ? 'Enter name' : 'Passwords do not match');
//       return;
//     }

//     setLoading(true);
//     try {
//       if (mode === 'login') {
//         console.log('Calling login API with', { email });
//         const res = await login({ email, password });
//         console.log('login response', res);
//         setDebug(res); // show raw response on UI

//         // Try common token shapes:
//         const token =
//           (res && res.token) ||
//           (res && res.accessToken) ||
//           (res && res.data && res.data.token) ||
//           (res && res.data && res.data.accessToken) ||
//           null;

//         if (token) {
//           localStorage.setItem('token', token);
//           console.log('token saved');
//           nav('/dashboard');
//         } else {
//           // maybe backend doesn't return token; show message
//           setError('Login OK but no token returned. See debug below.');
//         }
//       } else {
//         console.log('Calling register API with', { name, email });
//         const res = await register({ name, email, password });
//         console.log('register response', res);
//         setDebug(res);

//         const token =
//           (res && res.token) ||
//           (res && res.accessToken) ||
//           (res && res.data && res.data.token) ||
//           null;

//         if (token) {
//           localStorage.setItem('token', token);
//           nav('/dashboard');
//         } else {
//           setMode('login');
//           setError('Registration succeeded. Please sign in.');
//         }
//       }
//     } catch (err) {
//       console.error('API error', err);
//       const msg = err?.response?.data?.message || err?.response?.data || err?.message || 'Request failed';
//       setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
//       // show entire axios error object for debugging if you want:
//       setDebug({ axiosError: err?.response?.data || err?.toString() });
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
//       <div className="max-w-md w-full bg-white shadow-lg rounded-2xl border border-slate-100 overflow-hidden">
//         <div className="p-6">
//           <div className="flex items-center gap-3">
//             <img src={logoPath} alt="logo" className="w-12 h-12 rounded-lg object-cover" />
//             <div>
//               <h2 className="text-xl font-semibold">{mode === 'login' ? 'Sign in to Raynott' : 'Create your Raynott account'}</h2>
//               <p className="text-sm text-slate-500">{mode === 'login' ? 'Welcome back — enter your details below.' : 'Join Raynott — it takes a minute.'}</p>
//             </div>
//           </div>

//           <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//             {mode === 'register' && (
//               <div>
//                 <label className="text-sm font-medium text-slate-700">Full name</label>
//                 <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full rounded-lg border p-3" placeholder="Your full name" />
//               </div>
//             )}

//             <div>
//               <label className="text-sm font-medium text-slate-700">Email</label>
//               <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-1 block w-full rounded-lg border p-3" placeholder="you@example.com" />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">Password</label>
//               <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-1 block w-full rounded-lg border p-3" placeholder="Enter a secure password" />
//             </div>

//             {mode === 'register' && (
//               <div>
//                 <label className="text-sm font-medium text-slate-700">Confirm password</label>
//                 <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type="password" className="mt-1 block w-full rounded-lg border p-3" placeholder="Repeat password" />
//               </div>
//             )}

//             {error && <div className="text-sm text-red-600">{error}</div>}

//             <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl text-white font-semibold ${loading ? 'bg-sky-300' : 'bg-sky-500 hover:bg-sky-600'}`}>
//               {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
//             </button>
//           </form>

//           <div className="mt-4 text-center text-sm text-slate-500">
//             {mode === 'login' ? (
//               <>
//                 Don’t have an account?{' '}
//                 <button onClick={() => switchTo('register')} className="text-sky-500 font-medium">Create one</button>
//               </>
//             ) : (
//               <>
//                 Already have an account?{' '}
//                 <button onClick={() => switchTo('login')} className="text-sky-500 font-medium">Sign in</button>
//               </>
//             )}
//           </div>

//           {/* DEBUG: show raw response or error */}
//           {debug && (
//             <pre className="mt-4 p-3 bg-gray-100 text-xs rounded">{JSON.stringify(debug, null, 2)}</pre>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }








// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../services/AllApi'; // ensure path is correct

const logoPath = 'data:image/jpeg;base64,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'; // your screenshot/image path

export default function LoginRegister() {
  const nav = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const switchTo = (m) => {
    setError(null);
    setMode(m);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (loading) return;

    if (!email || !password) {
      setError('Provide email and password.');
      return;
    }
    if (mode === 'register' && (!name || password !== confirmPassword)) {
      setError(!name ? 'Enter name' : 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await login({ email, password });
        const token =
          (res && res.token) ||
          (res && res.accessToken) ||
          (res && res.data && res.data.token) ||
          null;

        if (token) {
          localStorage.setItem('token', token);
          // optional: set default axios header if you export api instance
          // api.defaults.headers.Authorization = `Bearer ${token}`;
          nav('/dashboard');
        } else {
          setError('Login succeeded but no token returned by backend.');
        }
      } else {
        await register({ name, email, password });
        // After register go to login page (no token stored)
        setMode('login');
        nav('/login');
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data || err?.message || 'Request failed';
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl border border-slate-100 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <img src={logoPath} alt="logo" className="w-12 h-12 rounded-lg object-cover" />
            <div>
              <h2 className="text-xl font-semibold">{mode === 'login' ? 'Sign in to Raynott' : 'Create your Raynott account'}</h2>
              <p className="text-sm text-slate-500">{mode === 'login' ? 'Welcome back — enter your details below.' : 'Join Raynott — it takes a minute.'}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="text-sm font-medium text-slate-700">Full name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full rounded-lg border p-3" placeholder="Your full name" />
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-1 block w-full rounded-lg border p-3" placeholder="you@example.com" />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Password</label>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-1 block w-full rounded-lg border p-3" placeholder="Enter a secure password" />
            </div>

            {mode === 'register' && (
              <div>
                <label className="text-sm font-medium text-slate-700">Confirm password</label>
                <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type="password" className="mt-1 block w-full rounded-lg border p-3" placeholder="Repeat password" />
              </div>
            )}

            {error && <div className="text-sm text-red-600">{error}</div>}

            <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl text-white font-semibold ${loading ? 'bg-sky-300' : 'bg-sky-500 hover:bg-sky-600'}`}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-slate-500">
            {mode === 'login' ? (
              <>
                Don’t have an account?{' '}
                <button onClick={() => switchTo('register')} className="text-sky-500 font-medium">Create one</button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button onClick={() => switchTo('login')} className="text-sky-500 font-medium">Sign in</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
