import { useMemo, useState } from 'react'
import whiteLogo from '@assets/LOGO_Beyaz-d23c165a-255a-43f1-9b62-293a2a33f6f9.png'

type CategoryItem = {
  label: string
  href: string
}

type CategoryGroup = {
  label: string
  items: CategoryItem[]
}

const dummyGroups: CategoryGroup[] = [
  {
    label: 'Protein',
    items: [
      { label: 'Whey Protein', href: '/urunler/whey-protein' },
      { label: 'Soya Protein', href: '/urunler/soya-protein' },
    ],
  },
  {
    label: 'Spor Gıdaları',
    items: [
      { label: 'Creatine', href: '/urunler/creatine' },
      { label: 'BCAA 4:1:1', href: '/urunler/bcaa-411' },
    ],
  },
]

export function Navbar() {
  const [openGroupLabel, setOpenGroupLabel] = useState<string | null>(null)

  const groups = useMemo(() => dummyGroups, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070a12]/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="/" className="flex items-center gap-3">
          <img src={whiteLogo} alt="OJS Nutrition" className="h-9 w-auto" />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#" className="text-sm font-semibold text-white/80 hover:text-white">
            Anasayfa
          </a>
          <a
            href="/urunler"
            className="text-sm font-semibold text-white/80 hover:text-white"
          >
            Ürünler
          </a>

          <div
            className="relative"
            onMouseEnter={() => setOpenGroupLabel('all')}
            onMouseLeave={() => setOpenGroupLabel(null)}
          >
            <button className="text-sm font-semibold text-white/80 hover:text-white">
              Kategoriler
            </button>

            {openGroupLabel ? (
              <div className="absolute right-0 top-full mt-3 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#0b0f1f] p-3 shadow-lg">
                <div className="space-y-2">
                  {groups.map((group) => (
                    <div key={group.label}>
                      <div className="px-2 pb-2 text-[12px] font-bold uppercase text-white/60">
                        {group.label}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {group.items.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            className="rounded-xl px-2 py-2 text-[13px] text-white/80 hover:bg-white/5 hover:text-white"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </nav>

        <div className="md:hidden">
          <button
            type="button"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white/80"
          >
            Menü
          </button>
        </div>
      </div>
    </header>
  )
}

