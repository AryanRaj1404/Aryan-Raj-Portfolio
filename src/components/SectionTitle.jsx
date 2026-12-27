function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-medium uppercase tracking-[0.35em] text-cyan-400">
        {subtitle}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-px w-24 bg-gradient-to-r from-cyan-400 to-transparent" />
    </div>
  );
}

export default SectionTitle;