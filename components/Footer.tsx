export default function Footer() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-neutral-500">
        © {new Date().getFullYear()} KLouna • Все права защищены
      </div>
    </footer>
  )
}
