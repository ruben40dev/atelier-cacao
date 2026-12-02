const MARQUEE_ITEMS = [
  'Esmeraldas · Ecuador 72%',
  'Valle de Sambirano · Madagascar 42%',
  'Avellana del Piamonte · 70%',
  'Pistacho & Sal Maldon',
  'Naranja Valenciana Confitada',
  'Frambuesa Liofilizada',
  'Flor de Sal & Pimienta Rosa · Sao Tomé',
  'AOVE de Andalucía & Romero',
]

export function CraftMarquee() {
  return (
    <div className="overflow-hidden border-y border-[#E6D9CA] bg-[#F3EBE0] py-3.5 text-[#5A3F2E]">
      <div className="animate-marquee">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-6 text-xs font-medium uppercase tracking-[0.22em]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C88A3B]" />
          </div>
        ))}
      </div>
    </div>
  )
}
