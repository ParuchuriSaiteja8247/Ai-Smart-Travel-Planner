// src/pages/Profile.jsx

import { useState } from 'react';
import { User, Pencil, X, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', avatarUrl: user?.avatarUrl || '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const startEditing = () => {
    setForm({ name: user?.name || '', phone: user?.phone || '', avatarUrl: user?.avatarUrl || '' });
    setErrors({});
    setEditing(true);
  };

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await updateProfile(form);
      toast.success('Profile updated');
      setEditing(false);
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      const message = err.response?.data?.message || 'Could not update profile';
      if (serverErrors) setErrors(serverErrors);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-6">Your Profile</h1>

        <div className="card">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-16 h-16 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center overflow-hidden text-xl">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User size={28} />
              )}
            </span>
            <div>
              <p className="font-display font-semibold text-lg text-slate-900">{user?.name}</p>
              <p className="text-sm text-slate-500">{user?.email}</p>
            </div>
          </div>

          {!editing ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400 mb-0.5">Phone</p>
                <p className="text-slate-800">{user?.phone || 'Not set'}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400 mb-0.5">Member since</p>
                <p className="text-slate-800">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                </p>
              </div>

              <button onClick={startEditing} className="btn-primary gap-2 mt-2">
                <Pencil size={16} />
                Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400"
                />
                {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400"
                />
                {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="avatarUrl" className="block text-sm font-medium text-slate-700 mb-1">
                  Profile Picture URL
                </label>
                <input
                  id="avatarUrl"
                  name="avatarUrl"
                  value={form.avatarUrl}
                  onChange={handleChange}
                  placeholder="https://…"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400"
                />
                {errors.avatarUrl && <p className="text-red-600 text-xs mt-1">{errors.avatarUrl}</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting} className="btn-primary gap-2">
                  <Check size={16} />
                  {submitting ? 'Saving…' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
