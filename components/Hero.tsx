import Image from 'next/image'

export default function Hero({ title, subtitle, image }: any) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl font-bold leading-tight">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-neutral-600">{subtitle}</p>}
      </div>
      {image && (
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow">
          <Image src={image} alt={title} fill className="object-cover" />
        </div>
      )}
    </section>
  )
}
