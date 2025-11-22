








// // src/pages/Dashboard.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   listAccounts,
//   createAccount,
//   deleteAccount,
//   listTransactions,
//   createTransaction,
//   deleteTransaction,
//   listBudgets,
//   createBudget,
//   getBudgetProgress,
//   monthlyCategory,
//   summary,
// } from '../services/AllApi';

// const logo = '/mnt/data/8ef0e2b9-1ef2-4769-a5f7-364f90e6bcc0.png';

// export default function Dashboard() {
//   const nav = useNavigate();

//   // UI & data state
//   const [active, setActive] = useState('overview'); // overview, accounts, transactions, budgets, insights
//   const [loading, setLoading] = useState(false);
//   const [accounts, setAccounts] = useState([]);
//   const [transactions, setTransactions] = useState([]);
//   const [budgets, setBudgets] = useState([]);
//   const [insights, setInsights] = useState({ categories: [], summary: null });
//   const [message, setMessage] = useState(null);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Account form
//   const [acctName, setAcctName] = useState('');
//   // keep human readable options in UI but coerce to lowercase before send
//   const [acctType, setAcctType] = useState('checking');
//   const [acctBalance, setAcctBalance] = useState('0');

//   // Transaction form
//   const [txAmount, setTxAmount] = useState('');
//   const [txDesc, setTxDesc] = useState('');
//   // backend expects 'credit' or 'debit'
//   const [txType, setTxType] = useState('debit');
//   const [selectedAccountId, setSelectedAccountId] = useState('');

//   // Budget form
//   const [budgetName, setBudgetName] = useState('');
//   const [budgetLimit, setBudgetLimit] = useState('');

//   useEffect(() => {
//     loadAll();
//     setSidebarOpen(false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     if (!message) return;
//     const t = setTimeout(() => setMessage(null), 4000);
//     return () => clearTimeout(t);
//   }, [message]);

//   /* ------------------------------
//      Helper: normalize API shapes
//      Accepts arrays, res.data arrays, or objects like {accounts:[]}
//      ------------------------------ */
//   function normalizeArrayShape(x, fallback = []) {
//     if (!x) return fallback;
//     if (Array.isArray(x)) return x;
//     if (x.data && Array.isArray(x.data)) return x.data;
//     if (x.accounts && Array.isArray(x.accounts)) return x.accounts;
//     if (x.categories && Array.isArray(x.categories)) return x.categories;
//     if (x.items && Array.isArray(x.items)) return x.items;
//     return fallback;
//   }

//   /* ------------------------------
//      loadAll: fetch accounts, transactions, budgets, insights
//      Defensive & logs errors for easier debugging
//      ------------------------------ */
//   async function loadAll() {
//     setLoading(true);
//     try {
//       const [a, t, b, cat, sum] = await Promise.all([
//         listAccounts().catch((e) => { console.error('listAccounts error', e); return []; }),
//         listTransactions({ limit: 10 }).catch((e) => { console.error('listTransactions error', e); return []; }),
//         listBudgets().catch((e) => { console.error('listBudgets error', e); return []; }),
//         monthlyCategory().catch((e) => { console.error('monthlyCategory error', e); return null; }),
//         summary().catch((e) => { console.error('summary error', e); return null; }),
//       ]);

//       setAccounts(normalizeArrayShape(a, []));
//       setTransactions(normalizeArrayShape(t, []));
//       setBudgets(normalizeArrayShape(b, []));
//       const categories = Array.isArray(cat) ? cat : (cat?.categories || cat?.data || []);
//       setInsights({ categories: categories || [], summary: (sum && (sum.data || sum)) || null });
//     } catch (err) {
//       console.error('loadAll caught', err);
//       setMessage('Failed to load data');
//     } finally {
//       setLoading(false);
//     }
//   }

//   /* ------------------------------
//      Accounts
//      ------------------------------ */
//   async function handleAddAccount(e) {
//     e.preventDefault();
//     try {
//       const payload = {
//         name: String(acctName || '').trim(),
//         type: String(acctType || 'checking').toLowerCase(),
//         balance: Number(acctBalance || 0),
//       };
//       console.log('createAccount payload', payload);
//       await createAccount(payload);
//       setMessage('Account created');
//       setAcctName('');
//       setAcctBalance('0');
//       await loadAll();
//     } catch (err) {
//       console.error('create account error', err);
//       const msg = err?.response?.data?.message || err?.message || 'Create account failed';
//       setMessage(msg);
//     }
//   }

//   async function handleDeleteAccount(id) {
//     if (!confirm('Delete this account?')) return;
//     try {
//       await deleteAccount(id);
//       setMessage('Account deleted');
//       if (selectedAccountId === id) setSelectedAccountId('');
//       await loadAll();
//     } catch (err) {
//       console.error('delete account error', err);
//       const msg = err?.response?.data?.message || err?.message || 'Delete failed';
//       setMessage(msg);
//     }
//   }

//   /* ------------------------------
//      Transactions
//      - ensure accountId present
//      - coerce amount to number
//      - normalize type to 'debit'|'credit'
//      ------------------------------ */
//   async function handleAddTransaction(e) {
//     e.preventDefault();

//     if (!selectedAccountId) {
//       setMessage('Please select an account');
//       return;
//     }

//     const amt = Number(txAmount);
//     if (!Number.isFinite(amt) || amt <= 0) {
//       setMessage('Enter a valid amount');
//       return;
//     }

//     try {
//       const normalizedType =
//         String(txType || 'debit').toLowerCase() === 'credit' ||
//         String(txType).toLowerCase() === 'income'
//           ? 'credit'
//           : 'debit';

//       const payload = {
//         accountId: selectedAccountId,
//         amount: amt,
//         description: txDesc || undefined,
//         type: normalizedType,
//       };

//       console.log('createTransaction payload', payload);
//       await createTransaction(payload);
//       setMessage('Transaction created');
//       setTxAmount('');
//       setTxDesc('');
//       await loadAll();
//     } catch (err) {
//       console.error('createTransaction error', err);
//       const msg = err?.response?.data?.message || err?.message || 'Create transaction failed';
//       setMessage(msg);
//     }
//   }

//   async function handleDeleteTransaction(id) {
//     if (!confirm('Delete this transaction?')) return;
//     try {
//       await deleteTransaction(id);
//       setMessage('Transaction deleted');
//       await loadAll();
//     } catch (err) {
//       console.error('deleteTransaction error', err);
//       const msg = err?.response?.data?.message || err?.message || 'Delete failed';
//       setMessage(msg);
//     }
//   }

//   /* ------------------------------
//      Budgets
//      ------------------------------ */
//   async function handleAddBudget(e) {
//     e.preventDefault();
//     try {
//       const payload = { name: String(budgetName || '').trim(), limit: Number(budgetLimit || 0) };
//       console.log('createBudget payload', payload);
//       await createBudget(payload);
//       setMessage('Budget created');
//       setBudgetName('');
//       setBudgetLimit('');
//       await loadAll();
//     } catch (err) {
//       console.error('createBudget error', err);
//       const msg = err?.response?.data?.message || err?.message || 'Create budget failed';
//       setMessage(msg);
//     }
//   }

//   /* ------------------------------
//      Logout
//      ------------------------------ */
//   function handleLogout() {
//     localStorage.removeItem('token');
//     nav('/');
//   }

//   /* ------------------------------
//      Small UI helpers
//      ------------------------------ */
//   function SidebarButton({ id, label }) {
//     return (
//       <button
//         onClick={() => {
//           setActive(id);
//           setSidebarOpen(false);
//         }}
//         className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${active === id ? 'bg-sky-50 text-sky-600' : 'hover:bg-gray-50'}`}
//       >
//         {label}
//       </button>
//     );
//   }

//   /* ------------------------------
//      Render
//      ------------------------------ */
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-screen-xl mx-auto px-4 py-6">
//         {/* top bar */}
//         <div className="flex items-center justify-between mb-4">
//           <div className="flex items-center gap-3">
//             <img src={logo} alt="logo" className="w-10 h-10 rounded-lg object-cover" />
//             <div className="font-semibold">Raynott Finance</div>
//           </div>

//           <div className="flex items-center gap-3">
//             <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-md bg-white shadow-sm lg:hidden">
//               {sidebarOpen ? 'Close' : 'Menu'}
//             </button>

//             <button onClick={loadAll} className="p-2 rounded-md bg-white shadow-sm border">
//               Refresh
//             </button>

//             <button onClick={handleLogout} className="ml-2 px-3 py-2 rounded-lg bg-red-50 text-red-600 border border-red-100">
//               Logout
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-12 gap-6">
//           {/* Sidebar */}
//           <aside className={`col-span-12 lg:col-span-3 ${sidebarOpen ? 'block' : 'hidden lg:block'}`}>
//             <div className="bg-white rounded-2xl p-4 shadow-sm sticky top-6">
//               <div className="flex items-center gap-3 mb-6">
//                 <img src={logo} alt="logo" className="w-10 h-10 rounded-lg object-cover" />
//                 <div>
//                   <div className="font-semibold">Raynott Finance</div>
//                   <div className="text-xs text-gray-400">Dashboard</div>
//                 </div>
//               </div>

//               <nav className="space-y-2">
//                 <SidebarButton id="overview" label="Overview" />
//                 <SidebarButton id="accounts" label="Accounts" />
//                 <SidebarButton id="transactions" label="Transactions" />
//                 <SidebarButton id="budgets" label="Budgets" />
//                 <SidebarButton id="insights" label="Insights" />
//               </nav>

//               <div className="mt-6">
//                 <button onClick={loadAll} className="w-full text-sm py-2 rounded-lg border">
//                   Refresh
//                 </button>
//                 <button onClick={handleLogout} className="w-full mt-2 text-sm py-2 rounded-lg border text-red-600">
//                   Logout
//                 </button>
//               </div>
//             </div>
//           </aside>

//           {/* Main content */}
//           <main className="col-span-12 lg:col-span-9">
//             <div className="bg-white rounded-2xl p-6 shadow-sm">
//               <div className="flex items-center justify-between mb-4">
//                 <h1 className="text-xl font-semibold capitalize">{active}</h1>
//                 <div className="text-sm text-gray-500">{loading ? 'Loading...' : 'Up-to-date'}</div>
//               </div>

//               {/* Overview */}
//               {active === 'overview' && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                   <div className="p-4 rounded-lg bg-sky-50">
//                     <div className="text-sm text-sky-700">Accounts</div>
//                     <div className="text-2xl font-semibold">{accounts.length}</div>
//                   </div>

//                   <div className="p-4 rounded-lg bg-white border">
//                     <div className="text-sm text-gray-500">Recent Transactions</div>
//                     <div className="mt-2 space-y-2 max-h-40 overflow-auto">
//                       {transactions.slice(0, 5).map((tx) => (
//                         <div key={tx._id} className="flex justify-between items-center">
//                           <div className="text-sm">{tx.description || tx.category || 'Transaction'}</div>
//                           <div className={`font-medium ${tx.type === 'debit' ? 'text-red-500' : 'text-green-600'}`}>₹{tx.amount}</div>
//                         </div>
//                       ))}
//                       {transactions.length === 0 && <div className="text-sm text-gray-500">No transactions</div>}
//                     </div>
//                   </div>

//                   <div className="p-4 rounded-lg bg-white border">
//                     <div className="text-sm text-gray-500">Insights</div>
//                     <div className="mt-2">
//                       <div className="text-sm">Top category</div>
//                       <div className="font-medium">{insights.categories[0]?.category || insights.categories[0]?.label || '—'}</div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Accounts view */}
//               {active === 'accounts' && (
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                   <div className="lg:col-span-2">
//                     <h3 className="font-semibold mb-3">Your accounts</h3>
//                     <div className="space-y-3">
//                       {accounts.length === 0 && <div className="text-sm text-gray-500">No accounts</div>}
//                       {accounts.map((ac) => (
//                         <div key={ac._id} className="p-3 bg-white rounded-lg border flex justify-between items-center">
//                           <div>
//                             <div className="text-sm text-gray-500 capitalize">{ac.type}</div>
//                             <div className="font-medium">{ac.name}</div>
//                           </div>
//                           <div className="text-right">
//                             <div className="font-semibold">₹{ac.balance}</div>
//                             <div className="text-xs text-gray-400">{ac.currency || 'INR'}</div>
//                             <div className="mt-2 flex gap-2 justify-end">
//                               <button onClick={() => handleDeleteAccount(ac._id)} className="text-sm text-red-500">
//                                 Delete
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <aside className="p-4 bg-white rounded-lg border">
//                     <h4 className="font-semibold mb-2">Add account</h4>
//                     <form onSubmit={handleAddAccount} className="space-y-3">
//                       <input value={acctName} onChange={(e) => setAcctName(e.target.value)} placeholder="Account name" className="w-full p-2 border rounded" required />
//                       <select value={acctType} onChange={(e) => setAcctType(e.target.value)} className="w-full p-2 border rounded">
//                         <option value="checking">Checking</option>
//                         <option value="savings">Savings</option>
//                         <option value="credit">Credit</option>
//                         <option value="wallet">Wallet</option>
//                         <option value="investment">Investment</option>
//                       </select>
//                       <input value={acctBalance} onChange={(e) => setAcctBalance(e.target.value)} placeholder="Starting balance" className="w-full p-2 border rounded" inputMode="numeric" />
//                       <button type="submit" className="w-full py-2 bg-sky-500 text-white rounded">
//                         Create
//                       </button>
//                     </form>
//                   </aside>
//                 </div>
//               )}

//               {/* Transactions view */}
//               {active === 'transactions' && (
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                   <div className="lg:col-span-2">
//                     <h3 className="font-semibold mb-3">Transactions</h3>
//                     <div className="space-y-2">
//                       {transactions.length === 0 && <div className="text-sm text-gray-500">No transactions</div>}
//                       {transactions.map((tx) => (
//                         <div key={tx._id} className="p-3 bg-white rounded-lg border flex justify-between items-center">
//                           <div>
//                             <div className="font-medium">{tx.description || tx.category || 'Transaction'}</div>
//                             <div className="text-xs text-gray-400">{tx.date ? new Date(tx.date).toLocaleString() : ''}</div>
//                           </div>
//                           <div className="text-right">
//                             <div className={`font-semibold ${tx.type === 'debit' ? 'text-red-500' : 'text-green-600'}`}>₹{tx.amount}</div>
//                             <div className="mt-2 flex gap-2 justify-end">
//                               <button onClick={() => handleDeleteTransaction(tx._id)} className="text-sm text-red-500">
//                                 Delete
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <aside className="p-4 bg-white rounded-lg border">
//                     <h4 className="font-semibold mb-2">Add transaction</h4>
//                     <form onSubmit={handleAddTransaction} className="space-y-3">
//                       <select
//                         value={selectedAccountId}
//                         onChange={(e) => setSelectedAccountId(e.target.value)}
//                         className="w-full p-2 border rounded"
//                         required
//                       >
//                         <option value="">Select account</option>
//                         {accounts.map((ac) => (
//                           <option key={ac._id} value={ac._id}>
//                             {ac.name} — ₹{ac.balance}
//                           </option>
//                         ))}
//                       </select>

//                       <input value={txDesc} onChange={(e) => setTxDesc(e.target.value)} placeholder="Description" className="w-full p-2 border rounded" />
//                       <input value={txAmount} onChange={(e) => setTxAmount(e.target.value)} placeholder="Amount" className="w-full p-2 border rounded" inputMode="numeric" />
//                       <select value={txType} onChange={(e) => setTxType(e.target.value)} className="w-full p-2 border rounded">
//                         <option value="debit">Expense (debit)</option>
//                         <option value="credit">Income (credit)</option>
//                       </select>

//                       <button type="submit" className="w-full py-2 bg-sky-500 text-white rounded">
//                         Create
//                       </button>
//                     </form>
//                   </aside>
//                 </div>
//               )}

//               {/* Budgets view */}
//               {active === 'budgets' && (
//                 <div>
//                   <h3 className="font-semibold mb-3">Budgets</h3>
//                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                     <div className="lg:col-span-2 space-y-3">
//                       {budgets.length === 0 && <div className="text-sm text-gray-500">No budgets</div>}
//                       {budgets.map((b) => (
//                         <div key={b._id} className="p-3 bg-white rounded-lg border flex justify-between items-center">
//                           <div>
//                             <div className="font-medium">{b.name}</div>
//                             <div className="text-xs text-gray-400">Limit: ₹{b.limit}</div>
//                           </div>
//                           <div className="text-right">
//                             <div className="text-sm">Progress</div>
//                             <div className="font-medium">{b._id ? <BudgetProgress id={b._id} /> : '—'}</div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <aside className="p-4 bg-white rounded-lg border">
//                       <h4 className="font-semibold mb-2">Create budget</h4>
//                       <form onSubmit={handleAddBudget} className="space-y-3">
//                         <input value={budgetName} onChange={(e) => setBudgetName(e.target.value)} placeholder="Budget name" className="w-full p-2 border rounded" />
//                         <input value={budgetLimit} onChange={(e) => setBudgetLimit(e.target.value)} placeholder="Limit" className="w-full p-2 border rounded" inputMode="numeric" />
//                         <button type="submit" className="w-full py-2 bg-sky-500 text-white rounded">
//                           Create
//                         </button>
//                       </form>
//                     </aside>
//                   </div>
//                 </div>
//               )}

//               {/* Insights view */}
//               {active === 'insights' && (
//                 <div>
//                   <h3 className="font-semibold mb-3">Insights</h3>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="p-4 bg-white rounded-lg border">
//                       <h4 className="font-medium mb-2">Monthly by category</h4>
//                       <CategoryList data={insights.categories} />
//                     </div>
//                     <div className="p-4 bg-white rounded-lg border">
//                       <h4 className="font-medium mb-2">Summary</h4>
//                       {insights.summary ? (
//                         <div className="space-y-2 text-sm">
//                           <div>
//                             Balance: <strong>₹{insights.summary.balance}</strong>
//                           </div>
//                           <div>
//                             Income (30d): <strong>₹{insights.summary.income30d}</strong>
//                           </div>
//                           <div>
//                             Expense (30d): <strong>₹{insights.summary.expense30d}</strong>
//                           </div>
//                         </div>
//                       ) : (
//                         <div className="text-sm text-gray-500">No summary available</div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Message */}
//               {message && <div className="mt-4 p-3 bg-green-50 text-green-700 rounded">{message}</div>}
//             </div>
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ------------------------------
//    BudgetProgress component — calls backend getBudgetProgress(id)
//    Normalizes response shapes and prevents crashing if shape differs.
//    ------------------------------ */
// function BudgetProgress({ id }) {
//   const [progress, setProgress] = useState(null);

//   useEffect(() => {
//     let mounted = true;
//     async function load() {
//       try {
//         const res = await getBudgetProgress(id);
//         if (!mounted) return;
//         const candidate = res?.data || res || {};
//         const obj = candidate.progress || candidate || {};
//         setProgress(obj);
//       } catch (err) {
//         console.error('getBudgetProgress error', err);
//         setProgress(null);
//       }
//     }
//     load();
//     return () => {
//       mounted = false;
//     };
//   }, [id]);

//   if (!progress) return '—';
//   const spent = Number(progress.spent || 0);
//   const limit = Number(progress.limit || 1);
//   const percent = Math.min(100, Math.round((spent / (limit || 1)) * 100));
//   return (
//     <div className="w-32">
//       <div className="text-sm">{percent}%</div>
//       <div className="w-full h-2 bg-gray-200 rounded overflow-hidden mt-1">
//         <div className="h-2 rounded" style={{ width: `${percent}%`, background: 'linear-gradient(90deg,#06b6d4,#0ea5e9)' }} />
//       </div>
//     </div>
//   );
// }

// /* ------------------------------
//    CategoryList used in Insights
//    ------------------------------ */
// function CategoryList({ data }) {
//   if (!data || !data.length) return <div className="text-sm text-gray-500">No data</div>;
//   return (
//     <div className="space-y-3">
//       {data.map((d) => (
//         <div key={d.category || d.label} className="flex justify-between items-center p-3 bg-white rounded-lg border">
//           <div className="text-sm">{d.category || d.label}</div>
//           <div className="font-medium">₹{d.amount}</div>
//         </div>
//       ))}
//     </div>
//   );
// }



// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  listAccounts,
  createAccount,
  deleteAccount,
  listTransactions,
  createTransaction,
  deleteTransaction,
  listBudgets,
  createBudget,
  getBudgetProgress,
  monthlyCategory,
  summary,
} from '../services/AllApi';
import { FiMenu, FiRefreshCw, FiLogOut, FiPlus, FiTrash2, FiHome, FiDollarSign, FiPieChart, FiBookOpen } from 'react-icons/fi';

const logo = 'data:image/jpeg;base64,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';

export default function Dashboard() {
  const nav = useNavigate();

  // UI & data state
  const [active, setActive] = useState('overview'); // overview, accounts, transactions, budgets, insights
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [insights, setInsights] = useState({ categories: [], summary: null });
  const [message, setMessage] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Account form
  const [acctName, setAcctName] = useState('');
  const [acctType, setAcctType] = useState('checking');
  const [acctBalance, setAcctBalance] = useState('0');

  // Transaction form
  const [txAmount, setTxAmount] = useState('');
  const [txDesc, setTxDesc] = useState('');
  const [txType, setTxType] = useState('debit');
  const [selectedAccountId, setSelectedAccountId] = useState('');

  // Budget form
  const [budgetName, setBudgetName] = useState('');
  const [budgetLimit, setBudgetLimit] = useState('');

  useEffect(() => {
    loadAll();
    setSidebarOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 3500);
    return () => clearTimeout(t);
  }, [message]);

  function normalizeArrayShape(x, fallback = []) {
    if (!x) return fallback;
    if (Array.isArray(x)) return x;
    if (x.data && Array.isArray(x.data)) return x.data;
    if (x.accounts && Array.isArray(x.accounts)) return x.accounts;
    if (x.categories && Array.isArray(x.categories)) return x.categories;
    if (x.items && Array.isArray(x.items)) return x.items;
    return fallback;
  }

  async function loadAll() {
    setLoading(true);
    try {
      const [a, t, b, cat, sum] = await Promise.all([
        listAccounts().catch((e) => { console.error('listAccounts error', e); return []; }),
        listTransactions({ limit: 10 }).catch((e) => { console.error('listTransactions error', e); return []; }),
        listBudgets().catch((e) => { console.error('listBudgets error', e); return []; }),
        monthlyCategory().catch((e) => { console.error('monthlyCategory error', e); return null; }),
        summary().catch((e) => { console.error('summary error', e); return null; }),
      ]);

      setAccounts(normalizeArrayShape(a, []));
      setTransactions(normalizeArrayShape(t, []));
      setBudgets(normalizeArrayShape(b, []));
      const categories = Array.isArray(cat) ? cat : (cat?.categories || cat?.data || []);
      setInsights({ categories: categories || [], summary: (sum && (sum.data || sum)) || null });
    } catch (err) {
      console.error('loadAll caught', err);
      setMessage('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  /* ------------------------------
     Accounts
     ------------------------------ */
  async function handleAddAccount(e) {
    e.preventDefault();
    try {
      const payload = {
        name: String(acctName || '').trim(),
        type: String(acctType || 'checking').toLowerCase(),
        balance: Number(acctBalance || 0),
      };
      await createAccount(payload);
      setMessage('Account created');
      setAcctName('');
      setAcctBalance('0');
      await loadAll();
      setActive('accounts');
    } catch (err) {
      console.error('create account error', err);
      const msg = err?.response?.data?.message || err?.message || 'Create account failed';
      setMessage(msg);
    }
  }

  async function handleDeleteAccount(id) {
    if (!confirm('Delete this account?')) return;
    try {
      await deleteAccount(id);
      setMessage('Account deleted');
      if (selectedAccountId === id) setSelectedAccountId('');
      await loadAll();
    } catch (err) {
      console.error('delete account error', err);
      const msg = err?.response?.data?.message || err?.message || 'Delete failed';
      setMessage(msg);
    }
  }

  /* ------------------------------
     Transactions
     ------------------------------ */
  async function handleAddTransaction(e) {
    e.preventDefault();

    if (!selectedAccountId) {
      setMessage('Please select an account');
      return;
    }

    const amt = Number(txAmount);
    if (!Number.isFinite(amt) || amt <= 0) {
      setMessage('Enter a valid amount');
      return;
    }

    try {
      const normalizedType =
        String(txType || 'debit').toLowerCase() === 'credit' ||
        String(txType).toLowerCase() === 'income'
          ? 'credit'
          : 'debit';

      const payload = {
        accountId: selectedAccountId,
        amount: amt,
        description: txDesc || undefined,
        type: normalizedType,
      };

      await createTransaction(payload);
      setMessage('Transaction created');
      setTxAmount('');
      setTxDesc('');
      await loadAll();
      setActive('transactions');
    } catch (err) {
      console.error('createTransaction error', err);
      const msg = err?.response?.data?.message || err?.message || 'Create transaction failed';
      setMessage(msg);
    }
  }

  async function handleDeleteTransaction(id) {
    if (!confirm('Delete this transaction?')) return;
    try {
      await deleteTransaction(id);
      setMessage('Transaction deleted');
      await loadAll();
    } catch (err) {
      console.error('deleteTransaction error', err);
      const msg = err?.response?.data?.message || err?.message || 'Delete failed';
      setMessage(msg);
    }
  }

  /* ------------------------------
     Budgets
     ------------------------------ */
  async function handleAddBudget(e) {
    e.preventDefault();
    try {
      const payload = { name: String(budgetName || '').trim(), limit: Number(budgetLimit || 0) };
      await createBudget(payload);
      setMessage('Budget created');
      setBudgetName('');
      setBudgetLimit('');
      await loadAll();
      setActive('budgets');
    } catch (err) {
      console.error('createBudget error', err);
      const msg = err?.response?.data?.message || err?.message || 'Create budget failed';
      setMessage(msg);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    nav('/');
  }

  function SidebarButton({ id, label, icon: Icon }) {
    return (
      <button
        onClick={() => { setActive(id); setSidebarOpen(false); }}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${active === id ? 'bg-sky-50 text-sky-600' : 'hover:bg-gray-50'}`}
        aria-current={active === id ? 'page' : undefined}
      >
        {Icon && <Icon className="text-lg" />}
        <span className="text-sm font-medium">{label}</span>
      </button>
    );
  }

  /* ------------------------------
     Responsive helpers & small UI tokens
     ------------------------------ */
  const pill = (label) => <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{label}</span>;

  /* ------------------------------
     Render
     ------------------------------ */
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      {/* Topbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-md hover:bg-gray-100 lg:hidden" aria-label="Open menu">
              <FiMenu />
            </button>

            <div className="flex items-center gap-3">
              <img src={logo} alt="logo" className="w-9 h-9 rounded-lg object-cover" />
              <div>
                <div className="font-semibold leading-tight">Raynott Finance</div>
                <div className="text-xs text-gray-500">Personal finance dashboard</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={loadAll} className="inline-flex items-center gap-2 px-3 py-1.5 border rounded-md hover:bg-gray-50" aria-label="Refresh">
              <FiRefreshCw /> <span className="text-sm hidden sm:inline">Refresh</span>
            </button>

            <button onClick={handleLogout} className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 border rounded-md hover:bg-red-100" aria-label="Logout">
              <FiLogOut /> <span className="text-sm hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 py-6 grid grid-cols-12 gap-6">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm sticky top-[72px]">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="logo" className="w-10 h-10 rounded-lg object-cover" />
              <div>
                <div className="font-semibold">Raynott Finance</div>
                <div className="text-xs text-gray-400">Dashboard</div>
              </div>
            </div>

            <nav className="space-y-2">
              <SidebarButton id="overview" label="Overview" icon={FiHome} />
              <SidebarButton id="accounts" label="Accounts" icon={FiDollarSign} />
              <SidebarButton id="transactions" label="Transactions" icon={FiBookOpen} />
              <SidebarButton id="budgets" label="Budgets" icon={FiPieChart} />
              <SidebarButton id="insights" label="Insights" icon={FiPieChart} />
            </nav>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <button onClick={() => { setActive('accounts'); setSidebarOpen(false); }} className="py-2 px-2 text-sm rounded-lg border hover:bg-gray-50">Accounts</button>
              <button onClick={() => { setActive('transactions'); setSidebarOpen(false); }} className="py-2 px-2 text-sm rounded-lg border hover:bg-gray-50">Transactions</button>
            </div>
          </div>
        </aside>

        {/* Sidebar Drawer (mobile) */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setSidebarOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-4 overflow-auto">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="logo" className="w-9 h-9 rounded-lg object-cover" />
                  <div>
                    <div className="font-semibold">Raynott</div>
                    <div className="text-xs text-gray-500">Finance</div>
                  </div>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="px-2 py-1 rounded hover:bg-gray-100">Close</button>
              </div>

              <nav className="space-y-2">
                <SidebarButton id="overview" label="Overview" icon={FiHome} />
                <SidebarButton id="accounts" label="Accounts" icon={FiDollarSign} />
                <SidebarButton id="transactions" label="Transactions" icon={FiBookOpen} />
                <SidebarButton id="budgets" label="Budgets" icon={FiPieChart} />
                <SidebarButton id="insights" label="Insights" icon={FiPieChart} />
              </nav>

              <div className="mt-6">
                <button onClick={() => { loadAll(); setSidebarOpen(false); }} className="w-full py-2 rounded-lg border">Refresh</button>
                <button onClick={() => { handleLogout(); setSidebarOpen(false); }} className="w-full mt-2 py-2 rounded-lg border text-red-600">Logout</button>
              </div>
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="col-span-12 lg:col-span-9">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-xl font-semibold capitalize">{active}</h1>
                <p className="text-xs text-gray-500 mt-1">{loading ? 'Loading data…' : 'Overview of your finances'}</p>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <div className="text-sm text-gray-500">{pill(accounts.length + ' accounts')}</div>
                <div className="text-sm text-gray-500">{pill(transactions.length + ' tx')}</div>
                <div className="text-sm text-gray-500">{pill(budgets.length + ' budgets')}</div>
              </div>
            </div>

            {/* Overview cards */}
            {active === 'overview' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-lg border bg-sky-50">
                  <div className="text-sm text-sky-700">Accounts</div>
                  <div className="text-2xl font-semibold">{accounts.length}</div>
                  <div className="text-xs text-gray-500 mt-2">Manage bank accounts, wallets and investments</div>
                </div>

                <div className="p-4 rounded-lg border bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">Recent Transactions</div>
                      <div className="mt-2 space-y-2 max-h-36 overflow-auto">
                        {transactions.slice(0, 6).map((tx) => (
                          <div key={tx._id} className="flex justify-between items-center text-sm">
                            <div className="truncate pr-2">{tx.description || tx.category || 'Transaction'}</div>
                            <div className={`font-semibold ${tx.type === 'debit' ? 'text-red-500' : 'text-green-600'}`}>₹{tx.amount}</div>
                          </div>
                        ))}
                        {transactions.length === 0 && <div className="text-sm text-gray-400">No transactions yet</div>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-white">
                  <div className="text-sm text-gray-500">Insights</div>
                  <div className="mt-2">
                    <div className="text-sm">Top category</div>
                    <div className="font-medium">{insights.categories[0]?.category || insights.categories[0]?.label || '—'}</div>
                    <div className="text-xs text-gray-400 mt-2">Income / expense summary (30d)</div>
                    <div className="mt-2 flex gap-3">
                      <div className="text-sm">
                        <div className="text-xs text-gray-500">Income</div>
                        <div className="font-semibold">₹{insights.summary?.income30d ?? '—'}</div>
                      </div>
                      <div className="text-sm">
                        <div className="text-xs text-gray-500">Expense</div>
                        <div className="font-semibold">₹{insights.summary?.expense30d ?? '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Accounts */}
            {active === 'accounts' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-3">
                  <h3 className="font-semibold">Your accounts</h3>
                  <div className="space-y-3">
                    {accounts.length === 0 && <div className="text-sm text-gray-500">No accounts</div>}
                    {accounts.map((ac) => (
                      <div key={ac._id} className="p-3 bg-white rounded-lg border flex justify-between items-center">
                        <div>
                          <div className="text-sm text-gray-500 capitalize">{ac.type}</div>
                          <div className="font-medium">{ac.name}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">₹{ac.balance}</div>
                          <div className="text-xs text-gray-400">{ac.currency || 'INR'}</div>
                          <div className="mt-2 flex gap-2 justify-end">
                            <button onClick={() => handleDeleteAccount(ac._id)} className="text-sm text-red-500 inline-flex items-center gap-2">
                              <FiTrash2 /> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="p-4 bg-white rounded-lg border">
                  <h4 className="font-semibold mb-2">Add account</h4>
                  <form onSubmit={handleAddAccount} className="space-y-3">
                    <input value={acctName} onChange={(e) => setAcctName(e.target.value)} placeholder="Account name" className="w-full p-2 border rounded" required />
                    <select value={acctType} onChange={(e) => setAcctType(e.target.value)} className="w-full p-2 border rounded">
                      <option value="checking">Checking</option>
                      <option value="savings">Savings</option>
                      <option value="credit">Credit</option>
                      <option value="wallet">Wallet</option>
                      <option value="investment">Investment</option>
                    </select>
                    <input value={acctBalance} onChange={(e) => setAcctBalance(e.target.value)} placeholder="Starting balance" className="w-full p-2 border rounded" inputMode="numeric" />
                    <button type="submit" className="w-full py-2 bg-sky-500 text-white rounded inline-flex items-center justify-center gap-2">
                      <FiPlus /> Create
                    </button>
                  </form>
                </aside>
              </div>
            )}

            {/* Transactions */}
            {active === 'transactions' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h3 className="font-semibold mb-3">Transactions</h3>
                  <div className="space-y-2">
                    {transactions.length === 0 && <div className="text-sm text-gray-500">No transactions</div>}
                    {transactions.map((tx) => (
                      <div key={tx._id} className="p-3 bg-white rounded-lg border flex justify-between items-center">
                        <div>
                          <div className="font-medium">{tx.description || tx.category || 'Transaction'}</div>
                          <div className="text-xs text-gray-400">{tx.date ? new Date(tx.date).toLocaleString() : ''}</div>
                        </div>
                        <div className="text-right">
                          <div className={`font-semibold ${tx.type === 'debit' ? 'text-red-500' : 'text-green-600'}`}>₹{tx.amount}</div>
                          <div className="mt-2 flex gap-2 justify-end">
                            <button onClick={() => handleDeleteTransaction(tx._id)} className="text-sm text-red-500 inline-flex items-center gap-2">
                              <FiTrash2 /> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="p-4 bg-white rounded-lg border">
                  <h4 className="font-semibold mb-2">Add transaction</h4>
                  <form onSubmit={handleAddTransaction} className="space-y-3">
                    <select
                      value={selectedAccountId}
                      onChange={(e) => setSelectedAccountId(e.target.value)}
                      className="w-full p-2 border rounded"
                      required
                    >
                      <option value="">Select account</option>
                      {accounts.map((ac) => (
                        <option key={ac._id} value={ac._id}>
                          {ac.name} — ₹{ac.balance}
                        </option>
                      ))}
                    </select>

                    <input value={txDesc} onChange={(e) => setTxDesc(e.target.value)} placeholder="Description" className="w-full p-2 border rounded" />
                    <input value={txAmount} onChange={(e) => setTxAmount(e.target.value)} placeholder="Amount" className="w-full p-2 border rounded" inputMode="numeric" />
                    <select value={txType} onChange={(e) => setTxType(e.target.value)} className="w-full p-2 border rounded">
                      <option value="debit">Expense (debit)</option>
                      <option value="credit">Income (credit)</option>
                    </select>

                    <button type="submit" className="w-full py-2 bg-sky-500 text-white rounded inline-flex items-center justify-center gap-2">
                      <FiPlus /> Create
                    </button>
                  </form>
                </aside>
              </div>
            )}

            {/* Budgets */}
            {active === 'budgets' && (
              <div>
                <h3 className="font-semibold mb-3">Budgets</h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-3">
                    {budgets.length === 0 && <div className="text-sm text-gray-500">No budgets</div>}
                    {budgets.map((b) => (
                      <div key={b._id} className="p-3 bg-white rounded-lg border flex justify-between items-center">
                        <div>
                          <div className="font-medium">{b.name}</div>
                          <div className="text-xs text-gray-400">Limit: ₹{b.limit}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm">Progress</div>
                          <div className="font-medium">{b._id ? <BudgetProgress id={b._id} /> : '—'}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <aside className="p-4 bg-white rounded-lg border">
                    <h4 className="font-semibold mb-2">Create budget</h4>
                    <form onSubmit={handleAddBudget} className="space-y-3">
                      <input value={budgetName} onChange={(e) => setBudgetName(e.target.value)} placeholder="Budget name" className="w-full p-2 border rounded" />
                      <input value={budgetLimit} onChange={(e) => setBudgetLimit(e.target.value)} placeholder="Limit" className="w-full p-2 border rounded" inputMode="numeric" />
                      <button type="submit" className="w-full py-2 bg-sky-500 text-white rounded inline-flex items-center justify-center gap-2">
                        <FiPlus /> Create
                      </button>
                    </form>
                  </aside>
                </div>
              </div>
            )}

            {/* Insights */}
            {active === 'insights' && (
              <div>
                <h3 className="font-semibold mb-3">Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-white rounded-lg border">
                    <h4 className="font-medium mb-2">Monthly by category</h4>
                    <CategoryList data={insights.categories} />
                  </div>
                  <div className="p-4 bg-white rounded-lg border">
                    <h4 className="font-medium mb-2">Summary</h4>
                    {insights.summary ? (
                      <div className="space-y-2 text-sm">
                        <div>Balance: <strong>₹{insights.summary.balance}</strong></div>
                        <div>Income (30d): <strong>₹{insights.summary.income30d}</strong></div>
                        <div>Expense (30d): <strong>₹{insights.summary.expense30d}</strong></div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500">No summary available</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Message */}
            {message && <div className="mt-4 p-3 bg-green-50 text-green-700 rounded">{message}</div>}
          </div>
        </main>
      </div>

      {/* Mobile bottom action bar */}
      <div className="fixed left-0 right-0 bottom-4 z-40 flex justify-center lg:hidden">
        <div className="w-[92%] max-w-lg bg-white rounded-full p-2 shadow-lg flex items-center justify-between gap-2">
          <button onClick={() => { setActive('accounts'); setSidebarOpen(false); }} className="flex-1 py-2 rounded-full text-sm font-medium">Accounts</button>
          <button onClick={() => { setActive('transactions'); setSidebarOpen(false); }} className="flex-1 py-2 rounded-full bg-sky-500 text-white inline-flex items-center justify-center gap-2">
            <FiPlus /> Tx
          </button>
        </div>
      </div>
    </div>
  );
}

/* BudgetProgress */
function BudgetProgress({ id }) {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await getBudgetProgress(id);
        if (!mounted) return;
        const candidate = res?.data || res || {};
        const obj = candidate.progress || candidate || {};
        setProgress(obj);
      } catch (err) {
        console.error('getBudgetProgress error', err);
        setProgress(null);
      }
    }
    load();
    return () => { mounted = false; };
  }, [id]);

  if (!progress) return '—';
  const spent = Number(progress.spent || 0);
  const limit = Number(progress.limit || 1);
  const percent = Math.min(100, Math.round((spent / (limit || 1)) * 100));
  return (
    <div className="w-28">
      <div className="text-sm">{percent}%</div>
      <div className="w-full h-2 bg-gray-200 rounded overflow-hidden mt-1">
        <div className="h-2 rounded" style={{ width: `${percent}%`, background: 'linear-gradient(90deg,#06b6d4,#0ea5e9)' }} />
      </div>
    </div>
  );
}

/* CategoryList */
function CategoryList({ data }) {
  if (!data || !data.length) return <div className="text-sm text-gray-500">No data</div>;
  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d.category || d.label} className="flex justify-between items-center p-3 bg-white rounded-lg border">
          <div className="text-sm">{d.category || d.label}</div>
          <div className="font-medium">₹{d.amount}</div>
        </div>
      ))}
    </div>
  );
}
