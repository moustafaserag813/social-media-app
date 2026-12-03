
export default function LeftSIdeBar() {
  return (
    <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">

            <h2 className="mb-5 text-lg font-bold text-slate-900">
              Your Space
            </h2>

            <div className="space-y-4 text-sm font-semibold text-slate-500">
              <p className="text-violet-600">✦ My Profile</p>
              <p>👥 Friends</p>
              <p>🔖 Saved Posts</p>
              <p>⚙ Settings</p>
            </div>

            <div className="mt-8 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4 text-white">
              <h3 className="font-bold">Stay Connected!</h3>
              <p className="mt-2 text-xs leading-6 text-violet-100">
                Share your moments and discover new communities.
              </p>
            </div>
          </div>
        </aside>
  )
}

