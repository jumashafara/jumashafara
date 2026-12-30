export function ListPage({ title, intro, children }: { title: React.ReactNode; intro: string; children: React.ReactNode }) {
  return (
    <div className="wrap min-h-[60vh] py-12 md:py-20">
      <h1 className="max-w-3xl text-4xl md:text-5xl">{title}</h1>
      <p className="mt-5 max-w-xl">{intro}</p>
      {children}
    </div>
  );
}
