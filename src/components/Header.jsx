export default function Header() {
  return (
    <header className="h-16 border-b flex items-center justify-between px-6 bg-white">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-r from-yellow-900 to-yellow-500 rounded"></div>
        <h1 className="font-semibold text-lg">ModifyPDF</h1>
      </div>

      <div className="w-8 h-8 rounded-full border flex items-center justify-center">
        👤
      </div>
    </header>
  );
}
