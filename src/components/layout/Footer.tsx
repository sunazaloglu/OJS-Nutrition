import certImg from '@assets/sertifiklarimiz1-4c3a2859-efa6-4e71-8fc4-9505a660ca61.png'

export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 px-4 pb-10 pt-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="text-sm font-semibold text-white/70">
            OJS Nutrition
          </div>

          <img src={certImg} alt="Sertifikalar" className="h-20 w-auto opacity-90" />
        </div>

        <div className="mt-6 text-xs text-white/45">
          Bu sayfa eğitim amaçlı tasarlanmıştır.
        </div>
      </div>
    </footer>
  )
}

