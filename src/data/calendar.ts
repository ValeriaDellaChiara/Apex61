export interface CalendarEntry {
  id: string;
  date: Date;
  displayDate: string;
  trackId: string;
  trackName: string;
  location: string;
  notes?: string;
}

export const calendarData: CalendarEntry[] = [
  // Marzo
  {
    id: 'mar-29-mugello',
    date: new Date(2027, 2, 29),
    displayDate: 'Lunedì 29 Marzo',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'mar-29-cremona',
    date: new Date(2027, 2, 29),
    displayDate: 'Lunedì 29 Marzo',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  // Aprile
  {
    id: 'apr-09-mugello',
    date: new Date(2027, 3, 9),
    displayDate: 'Venerdì 9 Aprile',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'apr-10-mugello',
    date: new Date(2027, 3, 10),
    displayDate: 'Sabato 10 Aprile',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'apr-23-mugello',
    date: new Date(2027, 3, 23),
    displayDate: 'Venerdì 23 Aprile',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'apr-24-mugello',
    date: new Date(2027, 3, 24),
    displayDate: 'Sabato 24 Aprile',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'apr-24-cremona',
    date: new Date(2027, 3, 24),
    displayDate: 'Sabato 24 Aprile',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'apr-25-cremona',
    date: new Date(2027, 3, 25),
    displayDate: 'Domenica 25 Aprile',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'apr-26-mugello',
    date: new Date(2027, 3, 26),
    displayDate: 'Lunedì 26 Aprile',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'apr-30-cremona',
    date: new Date(2027, 3, 30),
    displayDate: 'Venerdi 30 Aprile',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  // Maggio
  {
    id: 'may-01-cremona',
    date: new Date(2027, 4, 1),
    displayDate: 'Sabato 1 Maggio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'may-02-cremona',
    date: new Date(2027, 4, 2),
    displayDate: 'Domenica 2 Maggio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'may-03-cremona',
    date: new Date(2027, 4, 3),
    displayDate: 'Lunedì 3 Maggio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'may-08-cremona',
    date: new Date(2027, 4, 8),
    displayDate: 'Sabato 8 Maggio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona',
    notes: 'SUZUKI TESTER DAY'
  },
  {
    id: 'may-09-cremona',
    date: new Date(2027, 4, 9),
    displayDate: 'Domenica 9 Maggio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'may-10-misano',
    date: new Date(2027, 4, 10),
    displayDate: 'Lunedì 10 Maggio',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'may-15-mugello',
    date: new Date(2027, 4, 15),
    displayDate: 'Sabato 15 Maggio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'may-16-mugello',
    date: new Date(2027, 4, 16),
    displayDate: 'Domenica 16 Maggio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'may-16-magione',
    date: new Date(2027, 4, 16),
    displayDate: 'Domenica 16 Maggio',
    trackId: 'magione',
    trackName: 'Magione',
    location: 'Magione, Perugia'
  },
  {
    id: 'may-17-misano',
    date: new Date(2027, 4, 17),
    displayDate: 'Lunedì 17 Misano',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'may-17-mugello',
    date: new Date(2027, 4, 17),
    displayDate: 'Lunedì 17 Maggio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'may-17-cremona',
    date: new Date(2027, 4, 17),
    displayDate: 'Lunedì 17 Cremona',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  // Giugno
  {
    id: 'jun-02-mugello',
    date: new Date(2027, 5, 2),
    displayDate: 'Mercoledì 2 Giugno',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jun-07-misano',
    date: new Date(2027, 5, 7),
    displayDate: 'Lunedì 7 Giugno',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'jun-13-mugello',
    date: new Date(2027, 5, 13),
    displayDate: 'Domenica 13 Giugno',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jun-14-mugello',
    date: new Date(2027, 5, 14),
    displayDate: 'Lunedì 14 Giugno',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jun-21-cremona',
    date: new Date(2027, 5, 21),
    displayDate: 'Lunedì 21 Giugno',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'jun-25-misano',
    date: new Date(2027, 5, 25),
    displayDate: 'Venerdì 25 Giugno',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'jun-26-cremona',
    date: new Date(2027, 5, 26),
    displayDate: 'Sabato 26 Giugno',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'jun-27-cremona',
    date: new Date(2027, 5, 27),
    displayDate: 'Domenica 27 Giugno',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'jun-28-mugello',
    date: new Date(2027, 5, 28),
    displayDate: 'Lunedì 28 Giugno',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jun-28-cremona',
    date: new Date(2027, 5, 28),
    displayDate: 'Lunedì 28 Giugno',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  // Luglio
  {
    id: 'jul-16-mugello',
    date: new Date(2027, 6, 16),
    displayDate: 'Venerdì 16 Luglio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jul-17-mugello',
    date: new Date(2027, 6, 17),
    displayDate: 'Sabato 17 Luglio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jul-18-mugello',
    date: new Date(2027, 6, 18),
    displayDate: 'Domenica 18 Luglio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'jul-17-cremona',
    date: new Date(2027, 6, 17),
    displayDate: 'Sabato 17 Luglio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'jul-18-cremona',
    date: new Date(2027, 6, 18),
    displayDate: 'Domenica 18 Luglio',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'jul-26-misano',
    date: new Date(2027, 6, 26),
    displayDate: 'Lunedì 26 Luglio',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'jul-27-misano',
    date: new Date(2027, 6, 27),
    displayDate: 'Martedì 27 Luglio',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  // Agosto
  {
    id: '10-12-aug-2027-misano',
    date: new Date(2027, 8, 10-12),
    displayDate: '10-12 Agosto 2027',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini',
    notes: 'POSSIBILITA PACCHETTO INTERO'
  },
  {
    id: '13-15-aug-2027-misano',
    date: new Date(2027, 8, 13-15),
    displayDate: '13-15 Agosto 2027',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini',
    notes: 'POSSIBILITA PACCHETTO INTERO'
  },
  {
    id: '16-18-aug-2027-misano',
    date: new Date(2027, 8, 16-18),
    displayDate: '16-18 Agosto 2027',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini',
    notes: 'POSSIBILITA PACCHETTO INTERO'
  },{
    id: '30-1-jul-2027-mugello',
    date: new Date(2027, 6, 30-1),
    displayDate: '30-1 Luglio 2027',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze',
    notes: 'POSSIBILITA PACCHETTO INTERO'
  },
  {
    id: '1-3-oct-2027-mugello',
    date: new Date(2027, 10, 1-3),
    displayDate: '1-3 Ottobre 2027',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze',
    notes: 'POSSIBILITA PACCHETTO INTERO'
  },
  {
    id: 'aug-6-mugello',
    date: new Date(2027, 7, 6),
    displayDate: 'Venerdì 6 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-7-mugello',
    date: new Date(2027, 7, 7),
    displayDate: 'Sabato 7 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-8-mugello',
    date: new Date(2027, 7, 8),
    displayDate: 'Domenica 8 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-20-mugello',
    date: new Date(2027, 7, 20),
    displayDate: 'Venerdì 20 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-21-mugello',
    date: new Date(2027, 7, 21),
    displayDate: 'Sabato 21 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-21-cremona',
    date: new Date(2027, 7, 21),
    displayDate: 'Sabato 21 Agosto',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'aug-22-cremona',
    date: new Date(2027, 7, 22),
    displayDate: 'Domenica 22 Agosto',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'aug-22-mugello',
    date: new Date(2027, 7, 22),
    displayDate: 'Domenica 22 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-23-mugello',
    date: new Date(2027, 7, 23),
    displayDate: 'Lunedì 23 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-28-mugello',
    date: new Date(2027, 7, 28),
    displayDate: 'Sabato 28 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-29-mugello',
    date: new Date(2027, 7, 29),
    displayDate: 'Domenica 29 Agosto',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'aug-29-misano',
    date: new Date(2027, 7, 29),
    displayDate: 'Domenica 29 Agosto',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Aariatico, Rimini'
  },
  // Settembre
  {
    id: 'sep-13-mugello',
    date: new Date(2027, 8, 13),
    displayDate: 'Lunedì 13 Settembre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'sep-13-cremona',
    date: new Date(2027, 8, 13),
    displayDate: 'Lunedì 13 Settembre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'sep-14-mugello',
    date: new Date(2027, 8, 14),
    displayDate: 'Martedì 14 Maggio',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'sep-17-cremona',
    date: new Date(2027, 8, 17),
    displayDate: 'Venerdì 17 Settembre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'sep-18-cremona',
    date: new Date(2027, 8, 18),
    displayDate: 'Sabato 18 Settembre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'sep-19-cremona',
    date: new Date(2027, 8, 19),
    displayDate: 'Domenica 19 Settembre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
    {
    id: 'sep-20-cremona',
    date: new Date(2027, 8, 20),
    displayDate: 'Lunedì 20 Settembre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona'
  },
  {
    id: 'sep-25-misano',
    date: new Date(2027, 8, 25),
    displayDate: 'Sabato 25 Settembre',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'sep-27-mugello',
    date: new Date(2027, 8, 27),
    displayDate: 'Lunedì 27 Settembre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'sep-28-mugello',
    date: new Date(2027, 8, 28),
    displayDate: 'Martedì 28 Settembre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  // Ottobre
  {
    id: 'oct-02-misano',
    date: new Date(2027, 9, 2),
    displayDate: 'Sabato 2 Ottobre',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini'
  },
  {
    id: 'oct-04-mugello',
    date: new Date(2027, 9, 4),
    displayDate: 'Lunedì 4 Ottobre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'oct-04-cremona',
    date: new Date(2027, 9, 4),
    displayDate: 'Lunedì 4 Ottobre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona',
  },
  {
    id: 'oct-08-mugello',
    date: new Date(2027, 9, 8),
    displayDate: 'Venerdì 8 Ottobre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
  {
    id: 'oct-09-mugello',
    date: new Date(2027, 9, 9),
    displayDate: 'Sabato 9 Ottobre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
    {
    id: 'oct-09-cremona',
    date: new Date(2027, 9, 9),
    displayDate: 'Sabato 9 Ottobre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona',
  },
  {
    id: 'oct-10-mugello',
    date: new Date(2027, 9, 10),
    displayDate: 'Domenica 10 Ottobre',
    trackId: 'mugello',
    trackName: 'Mugello',
    location: 'Scarperia, Firenze'
  },
    {
    id: 'oct-11-cremona',
    date: new Date(2027, 9, 11),
    displayDate: 'Lunedì 11 Ottobre',
    trackId: 'cremona',
    trackName: 'Cremona',
    location: 'Cremona',
  },
  // GASS
  {
    id: 'gass-mar-2027-misano',
    date: new Date(2027, 2, 11),
    displayDate: '11-13 Marzo 2027',
    trackId: 'misano',
    trackName: 'Misano',
    location: 'Misano Adriatico, Rimini',
    notes: 'SOLO PACCHETTO INTERO'
  }
].sort((a, b) => a.date.getTime() - b.date.getTime());
