const Header = () => {
  return (
    <header className="w-full bg-white shadow-sm px-6 py-4">

      {/* FILA SUPERIOR → título + icono + perfil */}
      <div className="flex items-center justify-between">

        {/* IZQUIERDA */}
        <div className="flex items-center gap-3">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2} 
            stroke="currentColor" 
            className="w-6 h-6 text-slate-700"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>

          <h1 className="text-xl font-semibold text-slate-700">
            Attendance Dashboard
          </h1>
        </div>

        {/* PERFIL */}
        <img 
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          className="w-8 h-8 rounded-full border cursor-pointer"
          alt="Perfil"
        />
      </div>

    </header>
  );
};

export default Header;
