const Footer = () => {
  return (
    <footer className="bg-indigo-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-indigo-700 font-bold text-xs">AS</span>
            </div>
            <p className="font-bold">M. Aliou SOW</p>
          </div>
          <p className="text-indigo-200 text-sm">Plateforme de cours en ligne — Maths & Sciences Physiques</p>
        </div>

        <div>
          <p className="font-semibold mb-3">Matières</p>
          <ul className="text-indigo-200 text-sm space-y-1">
            <li>Mathématiques</li>
            <li>Sciences Physiques</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-3">Niveaux</p>
          <ul className="text-indigo-200 text-sm space-y-1">
            <li>4ème · 3ème</li>
            <li>2nde S · 1ère S · TS</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-indigo-700 text-center py-3 text-indigo-300 text-xs">
        © {new Date().getFullYear()} Plateforme M. Aliou SOW — Tous droits réservés
      </div>
    </footer>
  )
}

export default Footer