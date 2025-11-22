// src/pages/Transactions.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiSearch, FiTrash2, FiDownload, FiPlus } from 'react-icons/fi';
import { listTransactions, listAccounts, deleteTransaction, createTransaction } from '../services/AllApi';

/**
 * Transactions page
 * - Filters: account, type (debit/credit), search, date range
 * - Lightweight client pagination
 * - CSV export
 * - Create transaction quick panel
 */

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

export default function Transactions() {
  const nav = useNavigate();
  const qparams = useQuery();

  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // filters
  const [accountFilter, setAccountFilter] = useState(qparams.get('account') || '');
  const [typeFilter, setTypeFilter] = useState('all'); // all | debit | credit
  const [q, setQ] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // pagination (client)
  const [page, setPage] = useState(1);
  const perPage = 10;

  // quick add panel
  const [showCreate, setShowCreate] = useState(false);
  const [txAccount, setTxAccount] = useState(accountFilter || '');
  const [txAmount, setTxAmount] = useState('');
  const [txDesc, setTxDesc] = useState('');
  const [txType, setTxType] = useState('debit');

  useEffect(() => {
    loadAll();
    // if accountQuery present, keep it selected
    setTxAccount(accountFilter || '');
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(()=> setMessage(null), 3500);
    return ()=>clearTimeout(t);
  }, [message]);

  async function loadAll() {
    setLoading(true);
    try {
      const [txRes, acctRes] = await Promise.all([
        listTransactions({ limit: 100 }).catch(e => { console.error(e); return []; }),
        listAccounts().catch(e => { console.error(e); return []; }),
      ]);
      const txData = txRes?.data || txRes || [];
      const acctData = acctRes?.data || acctRes || [];
      setTransactions(Array.isArray(txData) ? txData : []);
      setAccounts(Array.isArray(acctData) ? acctData : []);
    } catch (err) {
      console.error('loadAll', err);
      setMessage('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this transaction?')) return;
    try {
      await deleteTransaction(id);
      setMessage('Transaction deleted');
      await loadAll();
    } catch (err) {
      console.error('deleteTransaction', err);
      setMessage('Delete failed');
    }
  }

  const filtered = useMemo(() => {
    let out = Array.isArray(transactions) ? [...transactions] : [];
    if (accountFilter) out = out.filter(t => (t.accountId === accountFilter) || (t.account?._id === accountFilter) || (t.accountId === String(accountFilter)));
    if (typeFilter !== 'all') out = out.filter(t => (t.type || '').toLowerCase() === typeFilter);
    if (q) {
      const s = q.toLowerCase();
      out = out.filter(t => (t.description || '').toLowerCase().includes(s) || (t.category || '').toLowerCase().includes(s));
    }
    if (dateFrom) {
      const from = new Date(dateFrom);
      out = out.filter(t => new Date(t.date) >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23,59,59,999);
      out = out.filter(t => new Date(t.date) <= to);
    }
    // newest first
    out.sort((a,b)=> new Date(b.date) - new Date(a.date));
    return out;
  }, [transactions, accountFilter, typeFilter, q, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page-1)*perPage, page*perPage);

  function downloadCSV() {
    const rows = [
      ['date','account','type','amount','description','category']
      , ...filtered.map(t => [
        t.date ? new Date(t.date).toISOString() : '',
        (t.account?.name || t.accountName || t.accountId || ''),
        t.type,
        Number(t.amount || 0),
        `"${(t.description || '').replace(/"/g, '""')}"`,
        `"${(t.category || '').replace(/"/g, '""')}"`,
      ])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!txAccount) { setMessage('Select account'); return;}
    const amt = Number(txAmount);
    if (!Number.isFinite(amt) || amt <= 0) { setMessage('Enter valid amount'); return; }
    try {
      const payload = { accountId: txAccount, amount: amt, type: txType, description: txDesc || undefined };
      await createTransaction(payload);
      setMessage('Transaction created');
      setTxAmount(''); setTxDesc('');
      await loadAll();
      setShowCreate(false);
      setPage(1);
    } catch (err) {
      console.error('createTransaction', err);
      setMessage('Create failed');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold">Transactions</h2>
            <p className="text-sm text-gray-500">Filter, export and manage transactions</p>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={downloadCSV} className="inline-flex items-center gap-2 px-3 py-2 border rounded-lg bg-white hover:bg-gray-50">
              <FiDownload/> Export CSV
            </button>
            <button onClick={()=>setShowCreate(s=>!s)} className="inline-flex items-center gap-2 px-3 py-2 bg-sky-500 text-white rounded-lg">
              <FiPlus/> Quick Add
            </button>
          </div>
        </div>

        {/* filters */}
        <div className="bg-white p-4 rounded-lg border mb-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <select value={accountFilter} onChange={(e)=> { setAccountFilter(e.target.value); setPage(1); }} className="p-2 border rounded">
              <option value="">All accounts</option>
              {accounts.map(a => <option key={a._id} value={a._id}>{a.name} — ₹{a.balance}</option>)}
            </select>

            <select value={typeFilter} onChange={(e)=> { setTypeFilter(e.target.value); setPage(1); }} className="p-2 border rounded">
              <option value="all">All types</option>
              <option value="debit">Expense (debit)</option>
              <option value="credit">Income (credit)</option>
            </select>

            <div className="flex gap-2">
              <input type="date" value={dateFrom} onChange={(e)=> { setDateFrom(e.target.value); setPage(1); }} className="p-2 border rounded w-full" />
              <input type="date" value={dateTo} onChange={(e)=> { setDateTo(e.target.value); setPage(1); }} className="p-2 border rounded w-full" />
            </div>

            <div className="relative">
              <input placeholder="Search description or category" value={q} onChange={(e)=> { setQ(e.target.value); setPage(1); }} className="pl-9 p-2 border rounded w-full" />
              <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* quick create panel */}
        {showCreate && (
          <div className="mb-4 p-4 bg-white rounded-lg border">
            <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-5 gap-2">
              <select className="p-2 border rounded" value={txAccount} onChange={(e)=>setTxAccount(e.target.value)} required>
                <option value="">Select account</option>
                {accounts.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}
              </select>

              <input placeholder="Amount" className="p-2 border rounded" value={txAmount} onChange={(e)=>setTxAmount(e.target.value)} inputMode="numeric" />
              <select className="p-2 border rounded" value={txType} onChange={(e)=>setTxType(e.target.value)}>
                <option value="debit">Expense (debit)</option>
                <option value="credit">Income (credit)</option>
              </select>
              <input placeholder="Description" className="p-2 border rounded col-span-2 md:col-span-2" value={txDesc} onChange={(e)=>setTxDesc(e.target.value)} />
              <div className="md:col-span-5 flex gap-2 justify-end">
                <button type="button" onClick={()=>setShowCreate(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded">Create</button>
              </div>
            </form>
          </div>
        )}

        {/* list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-3">
            <div className="p-3 bg-white rounded-lg border">
              <div className="flex items-center justify-between mb-3">
                <div className="font-medium">Transactions ({filtered.length})</div>
                <div className="text-sm text-gray-500">Showing page {page}/{totalPages}</div>
              </div>

              {loading && <div className="text-sm text-gray-500">Loading…</div>}
              {!loading && filtered.length === 0 && <div className="text-sm text-gray-500">No transactions</div>}

              <div className="space-y-2">
                {paged.map(tx => (
                  <div key={tx._id} className="flex items-center justify-between p-3 rounded border">
                    <div className="flex-1 pr-3">
                      <div className="flex items-baseline gap-3">
                        <div className="font-medium">{tx.description || tx.category || 'Transaction'}</div>
                        <div className="text-xs text-gray-400">· {tx.account?.name || tx.accountName || ''}</div>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{tx.date ? new Date(tx.date).toLocaleString() : ''}</div>
                    </div>

                    <div className="text-right">
                      <div className={`font-semibold ${tx.type === 'debit' ? 'text-red-500' : 'text-green-600'}`}>₹{tx.amount}</div>
                      <div className="mt-2 flex gap-2 justify-end">
                        <button onClick={()=>handleDelete(tx._id)} className="text-sm text-red-500 inline-flex items-center gap-2">
                          <FiTrash2/> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* pagination */}
              <div className="mt-3 flex items-center justify-between">
                <div className="text-sm text-gray-500">Total: {filtered.length} results</div>
                <div className="flex items-center gap-2">
                  <button disabled={page<=1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
                  <button disabled={page>=totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
                </div>
              </div>
            </div>
          </div>

          {/* right column: stats / filters summary */}
          <aside className="space-y-3">
            <div className="p-3 bg-white rounded-lg border">
              <div className="text-sm text-gray-500">Filters summary</div>
              <div className="mt-2">
                <div className="text-xs text-gray-400">Account</div>
                <div className="font-medium">{accounts.find(a=>a._id===accountFilter)?.name || (accountFilter ? accountFilter : 'All')}</div>
              </div>
              <div className="mt-2">
                <div className="text-xs text-gray-400">Type</div>
                <div className="font-medium">{typeFilter}</div>
              </div>

              <div className="mt-3">
                <div className="text-xs text-gray-400">Totals (filtered)</div>
                <div className="mt-2">
                  <div className="text-sm">Count: <strong>{filtered.length}</strong></div>
                  <div className="text-sm">Sum: <strong>₹{filtered.reduce((s,t)=> s + Number(t.amount||0), 0)}</strong></div>
                </div>
              </div>

              <div className="mt-3">
                <button onClick={downloadCSV} className="w-full py-2 px-3 border rounded inline-flex items-center justify-center gap-2">
                  <FiDownload/> Export filtered CSV
                </button>
              </div>
            </div>

            <div className="p-3 bg-white rounded-lg border">
              <div className="text-sm font-medium">Quick actions</div>
              <div className="mt-3 grid gap-2">
                <button onClick={()=> { setShowCreate(true); window.scrollTo({top:0, behavior:'smooth'}) }} className="py-2 px-3 bg-sky-500 text-white rounded">Add Transaction</button>
                <button onClick={()=> { setAccountFilter(''); setTypeFilter('all'); setQ(''); setDateFrom(''); setDateTo(''); setPage(1); }} className="py-2 px-3 border rounded">Reset filters</button>
              </div>
            </div>
          </aside>
        </div>

        {message && <div className="mt-4 p-3 bg-green-50 text-green-700 rounded">{message}</div>}
      </div>
    </div>
  );
}
