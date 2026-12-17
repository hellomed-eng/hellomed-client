import "@/ui/globals.css";

export default function AcuteConditionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-[#f5f5f7]">
      <div className="sm:py-10">{children}</div>
    </div>
  );
}
