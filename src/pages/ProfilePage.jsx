import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import api, { clearToken, errorMessage, fileUrl, getToken } from '../api/client';
import Card from '../components/Card';
import { Edit3, Share2 } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

export default function ProfilePage() {
  // State untuk tab aktif: 'semua-barang' | 'favorites' | 'reviews'
  const [activeTab, setActiveTab] = useState('semua-barang');
  const [user, setUser] = useState(null);
  const [myProducts, setMyProducts] = useState([]);
  const [draft, setDraft] = useState(null); // set while editing
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!getToken()) return;
    api
      .get('/users/me')
      .then((res) => setUser(res.data))
      .catch((e) => setMessage(errorMessage(e)));
    api
      .get('/products/mine')
      .then((res) => setMyProducts(res.data))
      .catch((e) => setMessage(errorMessage(e)));
  }, []);

  if (!getToken()) return <Navigate to="/login" replace />;

  async function saveProfile(e) {
    e.preventDefault();
    try {
      const res = await api.patch('/users/me', draft);
      setUser(res.data);
      setDraft(null);
      setMessage('Profil tersimpan');
    } catch (err) {
      setMessage(errorMessage(err));
    }
  }

  async function uploadAvatar(e) {
    const file = e.target.files[0];
    if (!file) return;
    const body = new FormData();
    body.append('avatar', file);
    try {
      const res = await api.put('/users/me/avatar', body);
      setUser(res.data);
      setMessage('Foto tersimpan');
    } catch (err) {
      setMessage(errorMessage(err));
    }
  }

  async function logout() {
    await api.post('/auth/logout').catch(() => {});
    clearToken();
    navigate('/login');
  }

  const showProducts = activeTab === 'semua-barang' && myProducts.length > 0;

  /** Untuk Navigasi bar di bawah profile */
  const tabs = [
    { id: 'semua-barang', label: 'Semua Barang' },
    { id: 'favorites', label: 'Favorites' },
    { id: 'reviews', label: 'Reviews' },
  ];

  return (
    <div className='min-h-screen bg-[#F2F0EB] font-sans text-gray-800 antialiased'>
      {/*  Konten Utama */}
      <main className='max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8'>
        <div className='bg-white rounded-lg shadow-sm border border-gray-100 p-6 sm:p-8 md:p-10 min-h-[560px]'>
          {/* Profile Information */}
          <div className='flex items-center space-x-4 sm:space-x-5'>
            {/* Foto Profile */}
            <label title="Ganti foto" className='w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#D9383A] flex items-center justify-center overflow-hidden border-2 border-white shadow-sm flex-shrink-0 cursor-pointer'>
              <img src={fileUrl(user?.avatarUrl) ?? profileImg} alt="Profile" className='w-full h-full object-cover'/>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadAvatar} className="hidden" />
            </label>

            {/* Nama & Email */}
            <div>
              <h2 className='text-base sm:text-lg font-bold text-gray-900 leading-snug'>
                {user?.username}
              </h2>
              <p className='text-xs sm:text-sm text-gray-500'>
                {user?.email}
              </p>
            </div>
          </div>

          {/* Info Pengguna */}
          <div className='flex items-center space-x-6 sm:space-x-8 mt-4 sm:mt-5 text-xs sm:text-sm font-semibold text-gray-800'>
            <div>
              <span>0</span> <span className='text-gray-700 font-normal'>Followers</span>
            </div>
            <div>
              <span>0</span> <span className='text-gray-700 font-normal'>Following</span>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className='flex flex-wrap items-center gap-2.5 sm:gap-3 mt-4 sm:mt-5'>
            <button
              type='button'
              onClick={() => setDraft(draft ? null : { username: user?.username, email: user?.email })}
              className='inline-flex items-center space-x-2 px-4 py-1.5 border border-gray-300 rounded text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 transition cursor-pointer'
            >
              <Edit3 className='w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500' />
              <span>Edit Profile</span>
            </button>
            <button
              type='button'
              className='inline-flex items-center space-x-2 px-5 sm:px-6 py-1.5 sm:py-2 border border-gray-300 rounded text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 transition cursor-pointer'
            >
              <Share2 className='w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 hidden' />
              <span>Bagi Toko</span>
            </button>
            <button
              type='button'
              onClick={logout}
              className='px-4 py-1.5 border border-[#D9383A] rounded text-xs sm:text-sm font-medium text-[#D9383A] hover:bg-red-50 cursor-pointer'
            >
              Logout
            </button>
          </div>

          {draft && (
            <form onSubmit={saveProfile} className='mt-4 flex max-w-sm flex-col gap-2'>
              <input aria-label="Username" value={draft.username} onChange={(e) => setDraft({ ...draft, username: e.target.value })} className='border border-gray-300 rounded px-3 py-2 text-sm' />
              <input aria-label="Email" type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className='border border-gray-300 rounded px-3 py-2 text-sm' />
              <button className='self-start rounded bg-[#D9383A] px-4 py-1.5 text-sm text-white cursor-pointer'>Simpan</button>
            </form>
          )}
          {message && <p role="status" className='mt-3 text-sm text-[#D9383A]'>{message}</p>}

          {/* Navigation Tabs */}
          <div className='border-b border-gray-200 mt-6 sm:mt-8'>
            <nav className='flex space-x-8 sm:space-x-12 -mb-px min-w-max'>
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2.5 sm:py-3 text-xs sm:text-sm transition-all relative font-normal cursor-pointer ${
                      isActive
                        ? 'text-[#D9383A] font-semibold'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className='absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D9383A] rounded-t-sm' />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {showProducts && (
            <div className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:flex md:flex-wrap'>
              {myProducts.map((p) => (
                <Card key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Tab Content: Empty State */}
          <div className={`${showProducts ? 'hidden' : 'flex'} py-16 sm:py-24 flex-col items-center justify-center text-center`}>
            <div className='w-28 h-28 sm:w-32 sm:h-32 relative flex items-center justify-center'>
              <svg
                viewBox="0 0 140 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <path
                  d="M 15 88 C 30 88, 48 78, 55 58 C 62 38, 45 28, 32 40 C 20 54, 34 76, 52 64 C 68 52, 85 35, 96 20"
                  stroke="#F28B82"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  fill="none"
                />
                <g transform="translate(85, 10) rotate(5)">
                  <polygon
                    points="2,14 36,0 16,36"
                    fill="#E5E7EB"
                    stroke="#D1D5DB"
                    strokeWidth="0.8"
                  />
                  <polygon
                    points="16,36 36,0 12,22"
                    fill="#D1D5DB"
                    stroke="#CBD5E1"
                    strokeWidth="0.8"
                  />
                  <polygon
                    points="36,0 12,22 0,16"
                    fill="#F9FAFB"
                    stroke="#E2E8F0"
                    strokeWidth="0.8"
                  />
                </g>
              </svg>
            </div>

            {/* Empty State Text */}
            <h3 className="text-sm sm:text-base font-bold text-gray-900 mt-5">
              Tidak ada apa-apa
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Masih kosong nih.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}