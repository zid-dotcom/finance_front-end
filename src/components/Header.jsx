



// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// export default function Header() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="fixed inset-x-0 top-0 z-30 backdrop-blur-sm">
//       <nav className="bg-white/80 border-b border-gray-200 shadow-sm">
//         <div className="max-w-screen-xl mx-auto px-4 md:px-6">
//           <div className="flex items-center justify-between h-16">
            
//             {/* Brand */}
//             <Link to="/" className="flex items-center gap-3">
//               {/* Custom Raynott Fintech Logo */}
//               <svg
//                 width="34"
//                 height="34"
//                 viewBox="0 0 48 48"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-8 w-8"
//               >
//                 <rect width="48" height="48" rx="10" fill="#2563EB"/>
//                 <path
//                   d="M14 30L22 18L28 26L34 18"
//                   stroke="white"
//                   strokeWidth="3"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>

//               <span className="text-lg font-semibold text-gray-900">
//                 Raynott Fintech
//               </span>
//             </Link>

//             {/* Desktop Nav */}
//             <div className="hidden md:flex items-center gap-8 text-sm font-medium">
//               <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
//               <Link to="dashboard/transactions" className="text-gray-700 hover:text-blue-600">Transactions</Link>
//               <Link to="/dashboard/accounts" className="text-gray-700 hover:text-blue-600">Accounts</Link>

//               {/* Search */}
//               <div className="relative">
//                 <input
//                   type="search"
//                   placeholder="Search..."
//                   className="w-64 px-3 py-2 rounded-md border border-gray-200 bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <button
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
//                   aria-label="Submit search"
//                 >
//                   🔍
//                 </button>
//               </div>

//               {/* <-- NAVIGATES TO /login */}
//               <Link
//                 to="/login"
//                 className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white shadow hover:bg-blue-700"
//               >
//                 Login
//               </Link>
//             </div>

//             {/* Mobile menu button */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setOpen(!open)}
//                 aria-controls="mobile-nav"
//                 aria-expanded={open}
//                 className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 {open ? (
//                   <svg width="24" height="24" fill="none" stroke="currentColor">
//                     <path d="M6 6L18 18M6 18L18 6" strokeWidth="2" strokeLinecap="round" />
//                   </svg>
//                 ) : (
//                   <svg width="24" height="24" fill="none" stroke="currentColor">
//                     <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="2" strokeLinecap="round" />
//                   </svg>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Nav */}
//         <div
//           id="mobile-nav"
//           className={`md:hidden transition-all duration-300 overflow-hidden bg-white border-t border-gray-200 ${
//             open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="px-4 pt-4 pb-6 space-y-3 text-sm font-medium">
//             <Link to="/" className="block px-3 py-2 rounded-md hover:bg-gray-100">
//               Home
//             </Link>

//             <Link to="/transactions" className="block px-3 py-2 rounded-md hover:bg-gray-100">
//               Transactions
//             </Link>

//             <Link to="/accounts" className="block px-3 py-2 rounded-md hover:bg-gray-100">
//               Accounts
//             </Link>

//             <Link to="/budget" className="block px-3 py-2 rounded-md hover:bg-gray-100">
//               Budget
//             </Link>

//             <div className="pt-2 border-t border-gray-200">
//               {/* <-- NAVIGATES TO /login */}
//               <Link
//                 to="/login"
//                 className="block w-full text-center px-3 py-2 rounded-lg bg-blue-600 text-white"
//               >
//                 Get started
//               </Link>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }





// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const nav = useNavigate();

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // helper to navigate and close menu
  function go(to) {
    setOpen(false);
    nav(to);
  }

  return (
    // fixed header — remember to add `pt-16` to your main container so content isn't hidden beneath it
    <header className="fixed inset-x-0 top-0 z-40 backdrop-blur-sm">
      <nav className="bg-white/90 border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-3">
              <svg
                width="34"
                height="34"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 shrink-0"
                aria-hidden
              >
                <rect width="48" height="48" rx="10" fill="#2563EB" />
                <path
                  d="M14 30L22 18L28 26L34 18"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="text-lg font-semibold text-gray-900">Raynott Fintech</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <Link to="/" className="text-gray-700 hover:text-blue-600">
                Home
              </Link>

              {/* explicit leading slash and correct dashboard namespace */}
              <Link to="/dashboard/transactions" className="text-gray-700 hover:text-blue-600">
                Transactions
              </Link>
              <Link to="/dashboard/accounts" className="text-gray-700 hover:text-blue-600">
                Accounts
              </Link>
            

              {/* search (desktop only) */}
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-64 px-3 py-2 rounded-md border border-gray-200 bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Search"
                />
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label="Submit search"
                >
                  🔍
                </button>
              </div>

              <Link
                to="/login"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white shadow hover:bg-blue-700"
              >
                Login
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setOpen(!open)}
                aria-controls="mobile-nav"
                aria-expanded={open}
                className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M6 6L18 18M6 18L18 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>

              {/* Small inline refresh or quick action if desired */}
              <button
                onClick={() => {
                  // quick refresh behavior — you can replace with a prop if needed
                  window.location.reload();
                }}
                title="Refresh"
                className="p-2 rounded-md bg-white shadow-sm border hover:bg-gray-50 hidden sm:inline-flex"
              >
                ⟳
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav panel (absolute overlay) */}
        <div
          id="mobile-nav"
          className={`md:hidden fixed inset-x-0 top-16 z-30 transform-gpu transition-transform duration-200 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
          }`}
          aria-hidden={!open}
        >
          <div className="mx-4 my-2 bg-white rounded-lg shadow-lg border overflow-hidden">
            <div className="px-4 py-3 space-y-1 text-sm font-medium">
              <button
                onClick={() => go("/")}
                className="w-full text-left block px-3 py-2 rounded-md hover:bg-gray-50"
              >
                Home
              </button>

              <button
                onClick={() => go("/dashboard/transactions")}
                className="w-full text-left block px-3 py-2 rounded-md hover:bg-gray-50"
              >
                Transactions
              </button>

              <button
                onClick={() => go("/dashboard/accounts")}
                className="w-full text-left block px-3 py-2 rounded-md hover:bg-gray-50"
              >
                Accounts
              </button>

              <button
                onClick={() => go("/dashboard/budgets")}
                className="w-full text-left block px-3 py-2 rounded-md hover:bg-gray-50"
              >
                Budgets
              </button>

              <div className="pt-2 border-t border-gray-100">
                <button
                  onClick={() => go("/login")}
                  className="w-full text-center block px-3 py-2 rounded-md bg-blue-600 text-white"
                >
                  Get started
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
