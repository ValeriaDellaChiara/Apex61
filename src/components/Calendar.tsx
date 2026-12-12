import { useState, useMemo } from 'react';
import { MapPin, MessageCircle, ChevronDown, X } from 'lucide-react';
import { calendarData, CalendarEntry } from '../data/calendar';
import { tracks } from '../data/tracks';

export function Calendar() {
  const [searchType, setSearchType] = useState<'all' | 'track' | 'month'>('all');
  const [selectedTrack, setSelectedTrack] = useState<string>('');
  const [selectedMonth, setSelectedMonth] = useState<string>('');

  const months = [
    { value: '2', label: 'Marzo' },
    { value: '3', label: 'Aprile' },
    { value: '4', label: 'Maggio' },
    { value: '5', label: 'Giugno' },
    { value: '6', label: 'Luglio' },
    { value: '7', label: 'Agosto' },
    { value: '8', label: 'Settembre' },
    { value: '9', label: 'Ottobre' },
  ];

  const filteredDates = useMemo(() => {
    let result = [...calendarData];

    if (searchType === 'track' && selectedTrack) {
      result = result.filter(d => d.trackId === selectedTrack);
    } else if (searchType === 'month' && selectedMonth) {
      result = result.filter(d => d.date.getMonth().toString() === selectedMonth);
    }

    return result;
  }, [searchType, selectedTrack, selectedMonth]);

  const handleTrackChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTrack(e.target.value);
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonth(e.target.value);
  };

  const resetFilters = () => {
    setSearchType('all');
    setSelectedTrack('');
    setSelectedMonth('');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const getWhatsAppLink = (entry: CalendarEntry) => {
    const message = `Ciao, vorrei avere informazioni per il corso del ${entry.displayDate} a ${entry.trackName}`;
    return `https://wa.me/393534342524?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="calendar" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Calendario corsi
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Consulta le prossime date disponibili e scegli il circuito o il mese che preferisci.
          </p>
        </div>

        {/* Filtri - Step 1: Selezione Tipo di Ricerca */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-col items-center space-y-8">
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => { setSearchType('all'); setSelectedTrack(''); setSelectedMonth(''); }}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center ${
                  searchType === 'all'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                    : 'bg-zinc-900 text-white/60 hover:text-white hover:bg-zinc-800'
                }`}
              >
                Tutte le date
              </button>
              <button
                onClick={() => { setSearchType('track'); setSelectedMonth(''); }}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center ${
                  searchType === 'track'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                    : 'bg-zinc-900 text-white/60 hover:text-white hover:bg-zinc-800'
                }`}
              >
                Filtra per Circuito
              </button>
              <button
                onClick={() => { setSearchType('month'); setSelectedTrack(''); }}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center ${
                  searchType === 'month'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                    : 'bg-zinc-900 text-white/60 hover:text-white hover:bg-zinc-800'
                }`}
              >
                Filtra per Mese
              </button>
            </div>

            {/* Step 2: Selezione Specifica */}
            <div className="w-full max-w-md animate-in fade-in slide-in-from-top-2 duration-300">
              {searchType === 'track' && (
                <div className="relative">
                  <select
                    value={selectedTrack}
                    onChange={handleTrackChange}
                    className="w-full bg-zinc-900 text-white border border-zinc-800 rounded-xl px-6 py-4 appearance-none focus:outline-none focus:ring-2 focus:ring-red-600 transition-all cursor-pointer text-lg font-medium"
                  >
                    <option value="">Scegli un circuito...</option>
                    {tracks.map(track => (
                      <option key={track.id} value={track.id}>
                        {track.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={24} />
                </div>
              )}

              {searchType === 'month' && (
                <div className="relative">
                  <select
                    value={selectedMonth}
                    onChange={handleMonthChange}
                    className="w-full bg-zinc-900 text-white border border-zinc-800 rounded-xl px-6 py-4 appearance-none focus:outline-none focus:ring-2 focus:ring-red-600 transition-all cursor-pointer text-lg font-medium"
                  >
                    <option value="">Scegli un mese...</option>
                    {months.map(month => (
                      <option key={month.value} value={month.value}>
                        {month.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={24} />
                </div>
              )}
            </div>

            {(selectedTrack || selectedMonth) && (
              <button
                onClick={resetFilters}
                className="flex items-center text-red-600 hover:text-red-500 font-bold transition-colors"
              >
                <X size={18} className="mr-2" />
                Rimuovi filtri
              </button>
            )}
          </div>
        </div>

        {/* Griglia Date Moderna */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {filteredDates.length > 0 ? (
            filteredDates.map((entry) => {
              // Estrazione speciale per date range tipo "11-13"
              const isRange = entry.displayDate.includes('-');
              const dayDisplay = isRange ? entry.displayDate.split(' ')[0] : entry.date.getDate();
              const month = entry.date.toLocaleString('it-IT', { month: 'short' }).toUpperCase();
              const weekday = isRange ? 'WEEKEND' : entry.date.toLocaleString('it-IT', { weekday: 'long' });

              return (
                <div
                  key={entry.id}
                  className="group relative bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden hover:border-red-600/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                >
                  {/* Sfondo Decorativo */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-red-600/10 transition-colors" />
                  
                  <div className="p-5 flex flex-col h-full">
                    {/* Header della Card: Data */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex flex-col">
                        <span className={`${isRange ? 'text-3xl' : 'text-4xl'} font-black text-white leading-none tracking-tighter`}>
                          {dayDisplay}
                        </span>
                        <span className="text-red-600 font-bold text-sm tracking-widest">
                          {month}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                          {weekday}
                        </span>
                        {entry.notes && (
                          <span className="inline-block mt-1 text-[9px] font-black bg-red-600 text-white px-2 py-0.5 rounded italic">
                            {entry.notes}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Info Circuito */}
                    <div className="mb-6 flex-grow">
                      <div className="flex items-center gap-2 text-white mb-1">
                        <MapPin size={14} className="text-red-600" />
                        <h3 className="font-bold text-base tracking-tight truncate">
                          {entry.trackName}
                        </h3>
                      </div>
                      <p className="text-white/40 text-[10px] pl-5 truncate uppercase tracking-wider">
                        {entry.location}
                      </p>
                    </div>

                    {/* Pulsante */}
                    <a
                      href={getWhatsAppLink(entry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative overflow-hidden bg-white/5 group-hover:bg-red-600 text-white py-3 rounded-xl text-[10px] font-black tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={14} className="group-hover:scale-110 transition-transform" />
                      PRENOTA O RICHIEDI INFO
                    </a>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-20 bg-zinc-900/30 rounded-3xl border border-white/5 border-dashed">
              <p className="text-xl text-white/60 mb-6">
                OOPS.. non ci sono ancora date disponibili.
              </p>
              <p className="text-xl text-white/60 mb-6">
               Contattaci per maggiori informazioni.
              </p>
              <button
                onClick={resetFilters}
                className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-lg font-bold transition-all"
              >
                MOSTRA TUTTO IL CALENDARIO
              </button>
            </div>
          )}
        </div>

        {/* Sezione Pacchetti Speciali spostata qui */}
        <div className="mt-20 border-t border-zinc-800/50 pt-16">
          <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
            <h4 className="text-white font-bold mb-4 text-2xl tracking-tight">
              Pacchetti Speciali
            </h4>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Vuoi vivere più giornate in pista? Abbiamo pacchetti speciali a prezzo agevolato.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-zinc-900 hover:bg-red-600 text-white border border-white/10 hover:border-red-600 px-8 py-4 rounded-xl font-bold tracking-[0.2em] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/20 text-sm"
            >
              CONTATTACI PER MAGGIORI INFO
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
