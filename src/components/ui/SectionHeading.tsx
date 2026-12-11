interface SectionHeadingProps {
  title: string
  description?: string
}

export default function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <h2 className="font-display text-3xl font-black uppercase leading-none text-white sm:text-5xl">{title}</h2>
      {description && <p className="max-w-sm text-slate-400 md:text-right">{description}</p>}
    </div>
  )
}
