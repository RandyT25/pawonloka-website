export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <article className="container-narrow max-w-2xl pt-6 md:pt-14 pb-20">
      <h1 className="font-display font-bold text-display-lg text-warm-900 mb-10">{title}</h1>
      {sections.map(([heading, body]) => (
        <section key={heading} className="mb-8">
          <h2 className="font-display font-bold text-xl text-warm-900 mb-2">{heading}</h2>
          <p className="text-warm-700 leading-relaxed">{body}</p>
        </section>
      ))}
    </article>
  )
}
