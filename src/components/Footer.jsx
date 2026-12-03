import { content } from '../content'

export default function Footer() {
  const { names, footer } = content
  const title = names.husband && names.wife ? `${names.husband} & ${names.wife}${names.surname ? ' ' + names.surname : ''}` : footer.title
  return (
    <footer className="border-t border-line px-6 py-16 text-center">
      <p className="font-serif text-3xl italic">{title}</p>
      <p className="mt-3 text-sm text-muted">{footer.text}</p>
    </footer>
  )
}
