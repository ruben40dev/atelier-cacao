const MARQUEE_ITEMS = [
  'Esmeraldas · Ecuador 72%',
  'Valle de Sambirano · Madagascar 42%',
  'Avellana del Piamonte · 70%',
  'Pistacho & Sal Maldon',
  'Naranja Valenciana Confitada',
  'Frambuesa Liofilizada',
  'Flor de Sal & Pimienta Rosa · Santo Tomé',
  'AOVE de Andalucía & Romero',
]

export function CraftMarquee() {
  return (
    <div className="overflow-hidden border-b border-[#E0D6C8] bg-[#EFE8DD] py-3 text-[#4A362A]">
      <div className="animate-marquee">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-6 text-[11px] font-medium uppercase tracking-[0.22em]">
              {item}
            </span>
            <span className="text-[11px] text-[#A67538]">/</span>
          </div>
        ))}
      </div>
    </div>
  )
}
