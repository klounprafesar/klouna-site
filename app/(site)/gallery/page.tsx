import { sanityClient } from '@/lib/sanity.client'
import { galleryQuery } from '@/lib/sanity.queries'
import GalleryGrid from '@/components/GalleryGrid'

export const revalidate = 60

export default async function GalleryPage() {
  const items = await sanityClient.fetch(galleryQuery)
  return <GalleryGrid items={items} />
}
