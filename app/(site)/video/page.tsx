import { sanityClient } from '@/lib/sanity.client'
import { videoQuery } from '@/lib/sanity.queries'
import VideoEmbed from '@/components/VideoEmbed'

export const revalidate = 60

export default async function VideoPage() {
  const items = await sanityClient.fetch(videoQuery)
  return (
    <div>
      {items?.map((v: any) => (
        <VideoEmbed key={v._id} url={v.url} />
      ))}
    </div>
  )
}
