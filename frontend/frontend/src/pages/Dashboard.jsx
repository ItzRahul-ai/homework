import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProfile } from '../api/authApi';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import Alert from '../components/Alert';

const STATS = [
  { icon: '🔐', label: 'Auth Status', value: 'Verified', color: 'green' },
  { icon: '📧', label: 'OTP Verified', value: 'Yes', color: 'indigo' },
  { icon: '🕒', label: 'Session', value: 'Active', color: 'yellow' },
  { icon: '🛡️', label: 'Security', value: 'JWT', color: 'red' },
];

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(!user);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) return;
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setUser(res.data.user || res.data);
      } catch {
        setError('Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user, setUser]);

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-8 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl">
            {loading ? '⏳' : '👤'}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {loading ? 'Loading...' : `Welcome, ${user?.name || user?.email || 'User'}!`}
            </h1>
            <p className="text-indigo-200 text-sm mt-0.5">
              {user?.email || 'Fetching your profile...'}
            </p>
          </div>
        </div>

        <Alert message={error} type="error" onClose={() => setError('')} />

        {/* Stats Grid */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-300 mb-4">Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </section>

        {/* Profile Card */}
        <section>
          <h2 className="text-lg font-semibold text-gray-300 mb-4">Your Profile</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            {loading ? (
              <div className="flex items-center gap-3 text-gray-400">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Loading profile...
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ProfileRow label="Name" value={user?.name || '—'} />
                <ProfileRow label="Email" value={user?.email || '—'} />
                <ProfileRow label="Role" value={user?.role || 'user'} />
                <ProfileRow label="Account ID" value={user?._id || user?.id || '—'} />
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-gray-500 uppercase tracking-wide">{label}</span>
      <span className="text-white font-medium break-all">{value}</span>
    </div>
  );
}
