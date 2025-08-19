export default function VideoEmbed({ url }: { url: string }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
        <iframe
          src={url}
          className="absolute inset-0 w-full h-full rounded-xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}
