// ---------- Ajustes: juega con estos valores ----------
const DURACION = 3000; // lo que tarda el viaje, en milisegundos
const CANTIDAD_ESTRELLAS = 60;
const CANTIDAD_COPOS = 45;
const MENSAJE_FINAL = "Llegó hasta España, y trajo la nieve";

// Un recuerdo por cada bola: la foto y lo que quieres decirle.
// Si dejas el texto vacío (""), se muestra solo la foto.
const RECUERDOS = [
  // En el pasto
  { foto: "fotos/foto 1.webp", texto: "Extraño verte reír así." },
  // Con los perros
  { foto: "fotos/foto2.webp", texto: "Por aquí también extrañan tus abrazos." },
  // Dormida con el gato
  { foto: "fotos/foto3.webp", texto: "Así te extraño: dormida y bien acompañada." },
  // María, papá y nuestro hermano en las luces
  { foto: "fotos/foto4.webp", texto: "Papá, nuestro hermano y tú. Yo no salgo, pero para mí las luces de Navidad tampoco son lo mismo sin ti." },
  // María, papá y Roberto atrás
  { foto: "fotos/foto5.webp", texto: "Papá, tú y yo ahí atrás. Nos debemos otra igual, aquí o en España." },
];

// La carta de la estrella. Va entre comillas invertidas (`)
// para poder escribir en varias líneas.
const CARTA = `María:

Extraño mucho que te vengas a dormir a mi cama, con las gatas encima de ti. Extraño tu compañía.

Contigo crecí y me crie. No nos parecemos en los gustos, pero siempre nos vamos a extrañar y a querer un montón.

Te deseo que cumplas todas tus metas. Y uno nunca sabe: o voy yo a visitarte, o vuelves tú. Lo que pase primero.

Feliz Navidad.
Roberto`;
const VELOCIDAD_CARTA = 40; // milisegundos entre letra y letra

// Dónde cuelga cada bola (en % del árbol) y su color
const BOLAS = [
  { x: 41.5, y: 33, color: "#e5484d" },
  { x: 61.5, y: 49, color: "#f4b740" },
  { x: 35, y: 57, color: "#7cc4ff" },
  { x: 68, y: 75, color: "#e5484d" },
  { x: 38, y: 77, color: "#f08bc0" },
];

// ---------- Elementos de la página ----------
const cielo = document.querySelector("#cielo");
const estrella = document.querySelector("#estrella");
const boton = document.querySelector("#enviar");
const mensaje = document.querySelector("#mensaje");
const colombia = document.querySelector("#colombia svg");
const espana = document.querySelector("#espana svg");
const entrar = document.querySelector("#entrar");
const pista = document.querySelector("#pista");
const sala = document.querySelector("#sala");
const arbol = document.querySelector("#arbol");
const recuerdo = document.querySelector("#recuerdo");
const tarjeta = document.querySelector("#tarjeta");
const foto = document.querySelector("#foto");
const texto = document.querySelector("#texto");
const punta = document.querySelector("#tocar-estrella");
const carta = document.querySelector("#carta");
const escrito = document.querySelector("#escrito");
const falta = document.querySelector("#falta");
const fotoCarta = document.querySelector("#foto-carta");

// Devuelve un número al azar entre min y max
function azar(min, max) {
  return min + Math.random() * (max - min);
}

// ---------- Estrellas del fondo ----------
function crearEstrellas() {
  for (let i = 0; i < CANTIDAD_ESTRELLAS; i++) {
    const punto = document.createElement("div");
    const tamano = azar(1, 3);
    punto.className = "punto";
    punto.style.width = punto.style.height = tamano + "px";
    punto.style.left = azar(0, 100) + "%";
    punto.style.top = azar(0, 50) + "%";
    punto.style.animationDelay = -azar(0, 6) + "s";
    document.querySelector("#estrellas").append(punto);
  }
}

// ---------- Nieve ----------
function empezarNieve() {
  for (let i = 0; i < CANTIDAD_COPOS; i++) {
    const copo = document.createElement("div");
    const tamano = azar(3, 8);
    copo.className = "copo";
    copo.style.width = copo.style.height = tamano + "px";
    copo.style.left = azar(-5, 100) + "%";
    copo.style.opacity = azar(0.5, 1);
    copo.style.animationDuration = azar(6, 13) + "s";
    copo.style.animationDelay = azar(0, 8) + "s";
    document.querySelector("#nieve").append(copo);
  }
}

// ---------- El viaje ----------
// Punto justo encima del techo de una casa
function techoDe(casa) {
  const caja = casa.getBoundingClientRect();
  return { x: caja.left + caja.width / 2, y: caja.top - 14 };
}

function ponerEstrella(x, y, giro = 0) {
  estrella.style.transform =
    `translate(${x - 22}px, ${y - 22}px) rotate(${giro}deg)`;
}

function soltarChispa(x, y) {
  const chispa = document.createElement("div");
  chispa.className = "chispa";
  chispa.style.transform = `translate(${x + azar(-8, 8)}px, ${y + azar(-8, 8)}px)`;
  chispa.addEventListener("animationend", () => chispa.remove());
  cielo.append(chispa);
}

function viajar() {
  const inicio = techoDe(colombia);
  const fin = techoDe(espana);
  const altura = cielo.clientHeight * 0.28; // qué tan alto sube el arco
  const comienzo = performance.now();

  function cuadro(ahora) {
    // avance va de 0 (sale) a 1 (llega)
    const avance = Math.min(Math.max((ahora - comienzo) / DURACION, 0), 1);
    const x = inicio.x + (fin.x - inicio.x) * avance;
    const recta = inicio.y + (fin.y - inicio.y) * avance;
    const y = recta - Math.sin(avance * Math.PI) * altura;

    ponerEstrella(x, y, avance * 360);

    if (avance < 1) {
      soltarChispa(x, y);
      requestAnimationFrame(cuadro); // pide dibujar el siguiente cuadro
    } else {
      llegar();
    }
  }
  requestAnimationFrame(cuadro);
}

let llego = false;

function llegar() {
  llego = true;
  document.querySelectorAll("#espana .ventana")
    .forEach((ventana) => ventana.classList.add("encendida"));
  mensaje.textContent = MENSAJE_FINAL;
  empezarNieve();
  entrar.hidden = false; // ahora sí se puede tocar la casa
  pista.hidden = false;
}

// Deja la estrella sobre la casa que toca
function acomodarEstrella() {
  const lugar = techoDe(llego ? espana : colombia);
  ponerEstrella(lugar.x, lugar.y);
}

// ---------- El árbol ----------
function colgarBolas() {
  BOLAS.forEach((datos, i) => {
    const bola = document.createElement("button");
    bola.className = "bola";
    bola.setAttribute("aria-label", "Recuerdo " + (i + 1));
    bola.style.left = datos.x + "%";
    bola.style.top = datos.y + "%";
    bola.style.setProperty("--color", datos.color);
    bola.style.animationDelay = 1.6 + i * 0.15 + "s"; // salen una por una

    bola.addEventListener("click", () => {
      bola.classList.add("vista");
      mostrarRecuerdo(i);
    });
    arbol.append(bola);
  });
}

// Abre la tarjeta con la foto de la bola que se tocó
function mostrarRecuerdo(i) {
  const datos = RECUERDOS[i];
  foto.src = datos.foto;
  foto.alt = datos.texto || "Foto del recuerdo " + (i + 1);
  texto.textContent = datos.texto;
  texto.hidden = datos.texto === "";
  tarjeta.showModal();

  const vistas = document.querySelectorAll(".bola.vista").length;
  if (vistas < RECUERDOS.length) {
    recuerdo.textContent = `Has abierto ${vistas} de ${RECUERDOS.length} recuerdos`;
  } else {
    recuerdo.textContent = "Ahora toca la estrella del árbol";
    punta.classList.add("lista");
  }
}

// ---------- La gata ----------
const gata = document.querySelector("#gata");
const globo = document.querySelector("#globo");

// Lo que hace con cada toque. "clase" activa la animación en
// estilos.css y "dura" es su tiempo en milisegundos.
const REACCIONES = [
  { clase: "bostezando", dice: "Uaaah...", dura: 2500 },
  { clase: "molesta", dice: "¡Mrrr! Déjame dormir", dura: 5000 },
];
let toques = 0;
let ocupada = false; // evita que empiece otra cosa sin terminar

function tocarGata() {
  if (ocupada) return;
  ocupada = true;

  // El % alterna: bosteza, se molesta, bosteza, se molesta...
  const reaccion = REACCIONES[toques % REACCIONES.length];
  toques++;

  gata.classList.add(reaccion.clase);
  globo.textContent = reaccion.dice;
  globo.hidden = false;

  setTimeout(() => {
    gata.classList.remove(reaccion.clase);
    globo.hidden = true;
    ocupada = false;
  }, reaccion.dura);
}

// ---------- La carta ----------
let reloj; // guarda el intervalo para poder detenerlo

// Muestra las primeras "cantidad" letras. Las demás ocupan su
// lugar sin verse, así el papel no cambia de tamaño.
function mostrarLetras(cantidad) {
  escrito.textContent = CARTA.slice(0, cantidad);
  falta.textContent = CARTA.slice(cantidad);
}

function abrirCarta() {
  let letras = 0;
  mostrarLetras(0);
  fotoCarta.hidden = true;
  carta.showModal();
  carta.scrollTop = 0; // empieza a leerse desde arriba

  clearInterval(reloj);
  reloj = setInterval(() => {
    letras++;
    mostrarLetras(letras);
    if (letras >= CARTA.length) completarCarta();
  }, VELOCIDAD_CARTA);
}

// Termina la carta y muestra la foto sorpresa.
// También se usa si toca el papel para no esperar.
function completarCarta() {
  clearInterval(reloj);
  mostrarLetras(CARTA.length);
  if (fotoCarta.hidden) {
    fotoCarta.hidden = false;
    fotoCarta.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// Descarga las fotos antes de que las toquen, para que abran al instante
function precargarFotos() {
  RECUERDOS.forEach((datos) => { new Image().src = datos.foto; });
}

function abrirCasa() {
  // La sala se abre como un círculo que nace en la casa
  const caja = espana.getBoundingClientRect();
  sala.style.setProperty("--x", caja.left + caja.width / 2 + "px");
  sala.style.setProperty("--y", caja.top + caja.height * 0.8 + "px");
  sala.hidden = false;
  entrar.hidden = true;
  pista.hidden = true;
  document.querySelector("#titulo-sala").focus();
}

// ---------- Arranque ----------
punta.addEventListener("click", abrirCarta);
document.querySelector("#tocar-gata").addEventListener("click", tocarGata);
document.querySelector("#papel").addEventListener("click", completarCarta);
document.querySelector("#cerrar-carta").addEventListener("click", () => carta.close());
carta.addEventListener("close", () => clearInterval(reloj));
colgarBolas();
entrar.addEventListener("click", abrirCasa);

document.querySelector("#cerrar").addEventListener("click", () => tarjeta.close());
tarjeta.addEventListener("click", (evento) => {
  if (evento.target === tarjeta) tarjeta.close(); // tocó por fuera de la foto
});
crearEstrellas();
acomodarEstrella();
window.addEventListener("resize", acomodarEstrella);

boton.addEventListener("click", () => {
  boton.hidden = true;
  precargarFotos();
  viajar();
});
