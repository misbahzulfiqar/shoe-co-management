type ModulePlaceholderProps = {
  title: string;
  description: string;
  planned: string[];
};

export function ModulePlaceholder({
  title,
  description,
  planned,
}: ModulePlaceholderProps) {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-zinc-500">Module structure</p>
        <h1 className="mt-1 text-2xl font-semibold text-zinc-900">{title}</h1>
        <p className="mt-2 max-w-3xl text-zinc-600">{description}</p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="text-sm font-medium text-zinc-900">Planned in this module</h2>
        <ul className="mt-3 grid gap-2 text-sm text-zinc-600 md:grid-cols-2">
          {planned.map((item) => (
            <li key={item} className="rounded-lg bg-zinc-50 px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
