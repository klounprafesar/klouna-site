import { sanityClient } from '@/lib/sanity.client'
import { homeQuery } from '@/lib/sanity.queries'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import RichText from '@/components/RichText'

export const revalidate = 60

export default async function HomePage() {
  const data = await sanityClient.fetch(homeQuery)
  return (
    <>
      {data?.hero && <Hero {...data.hero} />}
      {data?.sections?.map((s: any) => (
        <Section key={s._key} title={s.title}>
          <RichText value={s.body} />
        </Section>
      ))}
    </>
  )
}
