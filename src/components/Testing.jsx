import "../estilos/Testing.css";
import { FaBug, FaCheckCircle, FaShieldAlt, FaMobileAlt, FaUsers, FaExternalLinkAlt } from "react-icons/fa";

// Lo que encontré probando mis propios proyectos. Los números salen de las tablas
// "Hallazgos de pruebas" de cada README (si cambian allá, hay que actualizarlos acá).
const CASOS = [
  {
    proyecto: "Vencimientos",
    icono: <FaCheckCircle />,
    dato: "178 tests automatizados",
    puntos: [
      "126 tests de la API (Jest y Supertest) y 52 de la app, que corren con GitHub Actions en cada push.",
      "60 casos de prueba documentados: 46 automatizados y el resto probados a mano en iPhone y web.",
      "Pruebas de seguridad: tokens inválidos, acceso a datos de otros usuarios, inyección NoSQL y fuerza bruta.",
    ],
    enlace: "https://github.com/ErikaHolzm/vencimientos-app#pruebas-de-calidad",
  },
  {
    proyecto: "Peluquería",
    icono: <FaShieldAlt />,
    dato: "17 hallazgos, 2 de seguridad",
    puntos: [
      "Cualquiera podía ver las reservas con nombre, email y teléfono de los clientes, o cancelarlas, sin iniciar sesión.",
      "Un usuario común podía darse rol de administrador editando su propio perfil.",
      "El formulario decía «¡Reserva realizada con éxito!» con una fecha pasada, aunque no se guardaba nada.",
    ],
    enlace: "https://github.com/ErikaHolzm/backend-peluqueria#hallazgos-de-pruebas",
  },
  {
    proyecto: "Sistema de ventas",
    icono: <FaMobileAlt />,
    dato: "10 hallazgos",
    puntos: [
      "En el celular la pantalla de ventas no se podía desplazar: nunca se llegaba a la orden para cobrar.",
      "Después de las 21 h el reporte del día salía vacío, porque el servidor en la nube usa hora UTC.",
      "Los números de pedido saltaban de #24 a #30023 por cómo la base en la nube reserva los números.",
    ],
    enlace: "https://github.com/ErikaHolzm/ventas-frontend#hallazgos-de-pruebas",
  },
  {
    proyecto: "Alquiler de autos",
    icono: <FaBug />,
    dato: "15 hallazgos",
    puntos: [
      "El registro fallaba en la base en la nube por el modo estricto de MySQL, que en XAMPP no estaba activo.",
      "Las fechas de las reservas se mostraban un día antes en Uruguay por la zona horaria.",
      "Se podía crear dos cuentas con el mismo email; ahora responde 409 y la base tiene un índice único.",
    ],
    enlace: "https://github.com/ErikaHolzm/front-end-autos#hallazgos-de-pruebas",
  },
];

function Testing() {
  return (
    <section id="testing" className="testing">
      <h2>Testing y QA</h2>
      <p className="testing-intro">
        Pruebo cada proyecto como lo usaría alguien por primera vez, en compu y en celular. Lo que encuentro lo documento
        en una tabla de hallazgos en el README, con el caso probado, el resultado y cómo quedó.
      </p>

      <ul className="testing-lista">
        {CASOS.map((c) => (
          <li key={c.proyecto} className="testing-caso">
            <div className="testing-cabecera">
              <span className="testing-icono" aria-hidden="true">{c.icono}</span>
              <div>
                <h3>{c.proyecto}</h3>
                <span className="testing-dato">{c.dato}</span>
              </div>
            </div>
            <ul className="testing-puntos">
              {c.puntos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a href={c.enlace} target="_blank" rel="noopener noreferrer">
              Ver todos los hallazgos <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </li>
        ))}

        <li className="testing-caso testing-equipo">
          <div className="testing-cabecera">
            <span className="testing-icono" aria-hidden="true"><FaUsers /></span>
            <div>
              <h3>Veterinaria Guau Guau</h3>
              <span className="testing-dato">Testing manual en equipo · Jóvenes a Programar</span>
            </div>
          </div>
          <p>
            Diseño y ejecución de casos de prueba, reporte y seguimiento de incidencias, pruebas de regresión y testing
            exploratorio, organizados en Trello con el resto del equipo.
          </p>
          <a href="https://trello.com/b/xV40CCXv/etapa-3" target="_blank" rel="noopener noreferrer">
            Ver el tablero de Trello <FaExternalLinkAlt aria-hidden="true" />
          </a>
        </li>
      </ul>
    </section>
  );
}

export default Testing;
