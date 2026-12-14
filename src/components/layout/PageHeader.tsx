export function PageHeader({ titulo, descripcion, children }: { titulo: string; descripcion: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-md max-lg:pr-14">
      <div>
        <h1 className="theme-text-primary font-titulo-principal text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-primary max-lg:text-[29px]">
          {titulo}
        </h1>
        <p className="theme-text-muted mt-sm max-w-[68ch] text-on-surface-variant">{descripcion}</p>
      </div>
      {children}
    </header>
  );
}
