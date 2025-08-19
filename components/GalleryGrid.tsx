import Image from 'next/image'
import { urlFor } from '@/lib/sanity.image'

export default function GalleryGrid({ items }: any) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items?.map((it: any) => (
          <figure key={it._id} className="relative aspect-square overflow-hidden rounded-lg">
            {it.image && (
              <Image
                src={urlFor(it.image).width(800).height(800).fit('crop').url()}
                alt={it.title || ''}
                fill
                className="object-cover"
              />
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}
