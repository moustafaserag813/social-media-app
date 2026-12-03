

export default function RigtSideBar() {
  return (
     <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 space-y-5">

            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
              <h2 className="mb-5 font-bold text-slate-900">
                People You May Know
              </h2>

              <div className="space-y-5">

                {[
                  ["Omar Hassan", "omar_dev", "33"],
                  ["Mariam Ali", "mariam_ui", "44"],
                  ["Youssef Adel", "youssef", "68"],
                ].map(([name, username, img]) => (
                  <div key={username} className="flex items-center gap-3">
                    <img
                      src={`https://i.pravatar.cc/150?img=${img}`}
                      alt={name}
                      className="h-10 w-10 rounded-xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-slate-800">
                        {name}
                      </h3>
                      <p className="text-xs text-slate-400">
                        @{username}
                      </p>
                    </div>

                    <button className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-600 hover:bg-violet-600 hover:text-white">
                      Follow
                    </button>
                  </div>
                ))}

              </div>
            </div>

            <div className="px-3 text-xs leading-6 text-slate-400">
              About · Privacy · Terms · Community Guidelines
              <br />
              © 2026 Vybe Social
            </div>

          </div>
        </aside>
  )
}

