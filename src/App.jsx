




// src/App.jsx
// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// import Header from "./components/Header";
// import Homepage from "./pages/Home";
// import LoginRegister from "./pages/LoginRegister";
// import Dashboard from "./pages/Dashboard";
// import ProtectedRoute from "./components/ProtectedRoute";

// export default function App() {
//   const isAuthed = !!localStorage.getItem("token");

//   return (
//     <div>
//       <Header />

//       <Routes>
//         {/* If logged in, go straight to dashboard; otherwise show homepage */}
//         <Route
//           path="/"
//           element={isAuthed ? <Navigate to="/dashboard" replace /> : <Homepage />}
//         />

//         {/* Login + Register */}
//         <Route path="/login" element={<LoginRegister />} />

//         {/* Protected Dashboard */}
//         <Route
//           path="/dashboard/*"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </div>
//   );
// }



// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Homepage from "./pages/Home";
import LoginRegister from "./pages/LoginRegister";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

// new pages
import Accounts from "./pages/Accounts";
import Transactions from "./pages/Transactions";

export default function App() {
  const isAuthed = !!localStorage.getItem("token");

  return (
    <div>
      <Header />

      <Routes>
        {/* If logged in, go straight to dashboard; otherwise show homepage */}
        <Route
          path="/"
          element={isAuthed ? <Navigate to="/dashboard" replace /> : <Homepage />}
        />

        {/* Login + Register */}
        <Route path="/login" element={<LoginRegister />} />

        {/* Protected Dashboard (main dashboard overview page) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Standalone protected pages under dashboard namespace */}
        <Route
          path="/dashboard/accounts"
          element={
            <ProtectedRoute>
              <Accounts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/transactions"
          element={
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
