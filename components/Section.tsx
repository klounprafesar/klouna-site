export default function Section({ title, children }: any) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      {title && <h2 className="text-2xl font-semibold mb-4">{title}</h2>}
      <div className="prose max-w-none">{children}</div>
    </section>
  )
}
