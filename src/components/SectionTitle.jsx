export default function SectionTitle({ title }) {
  return (
    <div className="mb-16 text-center">
      <h2 className="font-serif text-4xl font-medium italic md:text-5xl">{title}</h2>
      <div className="mx-auto mt-5 h-px w-16 bg-sun" />
    </div>
  )
}
