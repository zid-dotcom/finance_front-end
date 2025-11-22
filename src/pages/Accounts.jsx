// src/pages/Accounts.jsx
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiTrash2, FiSearch, FiChevronDown } from 'react-icons/fi';
import { listAccounts, createAccount, deleteAccount } from '../services/AllApi';

export default function Accounts() {
  const nav = useNavigate();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // UI state for create form + local filters
  const [showCreate, setShowCreate] = useState(false);
  const [acctName, setAcctName] = useState('');
  const [acctType, setAcctType] = useState('checking');
  const [acctBalance, setAcctBalance] = useState('0');

  const [q, setQ] = useState('');
  const [sortBy, setSortBy] = useState('name'); // name | balance | type
  const [sortDir, setSortDir] = useState('asc');

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 3500);
    return () => clearTimeout(t);
  }, [message]);

  async function load() {
    setLoading(true);
    try {
      const res = await listAccounts();
      const data = res?.data || res || [];
      setAccounts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('listAccounts', err);
      setMessage('Failed to load accounts');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      const payload = { name: String(acctName).trim(), type: String(acctType).toLowerCase(), balance: Number(acctBalance || 0) };
      await createAccount(payload);
      setMessage('Account created');
      setAcctName(''); setAcctBalance('0'); setAcctType('checking'); setShowCreate(false);
      await load();
    } catch (err) {
      console.error('createAccount', err);
      setMessage(err?.response?.data?.message || 'Create failed');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this account?')) return;
    try {
      await deleteAccount(id);
      setMessage('Account deleted');
      await load();
    } catch (err) {
      console.error('deleteAccount', err);
      setMessage('Delete failed');
    }
  }

  const filtered = useMemo(() => {
    let out = [...accounts];
    if (q) {
      const s = q.toLowerCase();
      out = out.filter(a => (a.name || '').toLowerCase().includes(s) || (a.type || '').toLowerCase().includes(s));
    }
    out.sort((a,b) => {
      if (sortBy === 'balance') {
        return sortDir === 'asc' ? (Number(a.balance||0) - Number(b.balance||0)) : (Number(b.balance||0) - Number(a.balance||0));
      }
      const va = (a[sortBy] || '').toString().toLowerCase();
      const vb = (b[sortBy] || '').toString().toLowerCase();
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return out;
  }, [accounts, q, sortBy, sortDir]);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold">Accounts</h2>
            <p className="text-sm text-gray-500">Manage wallets, bank accounts & credit accounts</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search accounts" className="pl-9 pr-3 py-2 rounded-lg border w-64" />
              <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            </div>

            <div className="flex items-center gap-2">
              <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)} className="p-2 border rounded-lg text-sm">
                <option value="name">Sort: Name</option>
                <option value="balance">Sort: Balance</option>
                <option value="type">Sort: Type</option>
              </select>
              <button onClick={()=>setSortDir(s=> s === 'asc' ? 'desc' : 'asc')} className="p-2 border rounded-lg" title="Toggle sort direction">
                <FiChevronDown className={`${sortDir==='asc' ? 'rotate-180' : ''} transition-transform`} />
              </button>
            </div>

            <button onClick={()=>setShowCreate(s => !s)} className="inline-flex items-center gap-2 px-3 py-2 bg-sky-500 text-white rounded-lg shadow-sm">
              <FiPlus/> Add
            </button>
          </div>
        </div>

        {/* create form (collapsible) */}
        {showCreate && (
          <div className="mb-4 p-4 bg-white rounded-lg border shadow-sm">
            <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required value={acctName} onChange={(e)=>setAcctName(e.target.value)} placeholder="Account name" className="p-2 border rounded" />
              <select value={acctType} onChange={(e)=>setAcctType(e.target.value)} className="p-2 border rounded">
                <option value="checking">Checking</option>
                <option value="savings">Savings</option>
                <option value="credit">Credit</option>
                <option value="wallet">Wallet</option>
                <option value="investment">Investment</option>
              </select>
              <div className="flex gap-2">
                <input value={acctBalance} onChange={(e)=>setAcctBalance(e.target.value)} placeholder="Starting balance" className="p-2 border rounded flex-1" inputMode="numeric" />
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded-lg">Create</button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* accounts list */}
          <div className="lg:col-span-3">
            <div className="space-y-3">
              {loading && <div className="text-sm text-gray-500">Loading accounts…</div>}
              {!loading && filtered.length === 0 && <div className="text-sm text-gray-500">No accounts found</div>}
              {filtered.map(ac => (
                <div key={ac._id} className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                  <div>
                    <div className="text-sm text-gray-500 capitalize">{ac.type}</div>
                    <div className="font-medium text-base">{ac.name}</div>
                    <div className="text-xs text-gray-400 mt-1">ID: {ac._id}</div>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-semibold">₹{ac.balance}</div>
                    <div className="text-xs text-gray-500">{ac.currency || 'INR'}</div>
                    <div className="mt-2 flex items-center justify-end gap-2">
                      <button onClick={()=>nav(`/transactions?account=${ac._id}`)} className="text-sm px-3 py-1 border rounded-lg hover:bg-gray-50">View TX</button>
                      <button onClick={()=>handleDelete(ac._id)} className="text-sm text-red-500 inline-flex items-center gap-2">
                        <FiTrash2/> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* quick stats / tips */}
          <aside className="p-4 bg-white rounded-lg border">
            <div className="text-sm text-gray-500">Accounts summary</div>
            <div className="mt-3">
              <div className="text-xs text-gray-500">Total accounts</div>
              <div className="text-xl font-semibold">{accounts.length}</div>
            </div>
            <div className="mt-4">
              <div className="text-xs text-gray-500">Combined balance</div>
              <div className="text-lg font-semibold">₹{accounts.reduce((s, a) => s + Number(a.balance || 0), 0)}</div>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              Tip: Click <span className="font-medium">View TX</span> to jump to transactions for that account.
            </div>
          </aside>
        </div>

        {message && <div className="mt-4 p-3 bg-green-50 text-green-700 rounded">{message}</div>}
      </div>
    </div>
  );
}
