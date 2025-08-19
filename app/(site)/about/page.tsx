import { sanityClient } from '@/lib/sanity.client'
import { aboutQuery } from '@/lib/sanity.queries'
import Section from '@/components/Section'
import RichText from '@/components/RichText'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity.image'

export const revalidate = 60

export default async function AboutPage() {
  const data = await sanityClient.fetch(aboutQuery)
  return (
    <Section title={data?.title}>
      {data?.portrait && (
        <div className="relative w-64 h-64 float-right ml-6 mb-4 rounded-xl overflow-hidden">
          <Image src={urlFor(data.portrait).width(800).height(800).url()} alt="Портрет" fill className="object-cover" />
        </div>
      )}
      <RichText value={data?.body} />
    </Section>
  )
}
