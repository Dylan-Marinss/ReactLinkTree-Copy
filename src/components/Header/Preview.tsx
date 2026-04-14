interface PreviewProps {
  children: React.ReactNode;
  preview: React.ReactNode;
}

export const PreviewLayout = ({ children, preview }: PreviewProps) => {
  return (
    <div className="container mx-auto flex">
      <main className="w-8/12 p-4">
        {children}
      </main>

      <aside className="w-4/12 p-4">
        {preview}
      </aside>
    </div>
  );
};