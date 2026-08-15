const fs = require('fs');
const path = require('path');

const homePath = path.join(__dirname, 'src/components/Home.jsx');
let home = fs.readFileSync(homePath, 'utf8');

const newCards = `// ── Cartas ────────────────────────────────────────────────────
const CARDS = [
  { key:'music',    icon:'🎵', label:'Canción',           sub:'Nuestra melodía',    border:'rgba(192,56,85,0.45)',  glow:'rgba(192,56,85,0.3)',  grad:'linear-gradient(145deg,rgba(192,56,85,0.22),rgba(80,10,25,0.10))' },
  { key:'journey',  icon:'✨', label:'Nuestro Viaje',     sub:'Paso a paso',        border:'rgba(201,168,76,0.45)', glow:'rgba(201,168,76,0.3)', grad:'linear-gradient(145deg,rgba(201,168,76,0.22),rgba(80,60,10,0.10))' },
  { key:'memories', icon:'📸', label:'Baúl de Recuerdos', sub:'Tesoros guardados',  border:'rgba(123,94,167,0.45)', glow:'rgba(123,94,167,0.3)', grad:'linear-gradient(145deg,rgba(123,94,167,0.22),rgba(50,20,90,0.10))' },
  { key:'months',   icon:'🗓️', label:'Nuestros Meses',    sub:'Tiempo a tu lado',   border:'rgba(220,70,95,0.45)',  glow:'rgba(220,70,95,0.3)',  grad:'linear-gradient(145deg,rgba(220,70,95,0.22),rgba(100,15,30,0.10))' },
];`;

home = home.replace(/\/\/ ── Cartas ──[\s\S]*?\];/, newCards);
fs.writeFileSync(homePath, home, 'utf8');
