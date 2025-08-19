import Section from '@/components/Section'

export const revalidate = 60

export default function ContactsPage() {
  return (
    <Section title="Контакты">
      <p>Email: <a href="mailto:hello@klouna.ru">hello@klouna.ru</a></p>
      <p>Соцсети: укажем из Sanity Settings</p>
    </Section>
  )
}
