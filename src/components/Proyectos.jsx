import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../estilos/Proyectos.css";
import { FaGitlab } from "react-icons/fa";

function Proyectos() {
  const [modalImg, setModalImg] = useState(null);

  
  useEffect(() => {
    if (modalImg) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [modalImg]);

  
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalImg(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const proyectos = [
    {
      nombre: "Vencimientos",
      descripcion:
        "App móvil para no olvidarte de lo que vence (libreta de conducir, seguro, cédula, carné de salud). Registro con confirmación del email por código, recuperación de contraseña por email, recordatorios con categoría y fecha, estados por colores y notificaciones locales programadas antes de cada vencimiento. Hecha con TypeScript de punta a punta: React Native + Expo, API REST con Node.js y Express, y MongoDB Atlas. Tiene 178 tests automáticos que corren con GitHub Actions en cada push, 60 casos de prueba documentados (cuenta, seguridad, fechas, notificaciones y web) y pruebas en un iPhone real; los errores encontrados se corrigieron y quedaron anotados en el README. Tiene una demo web en línea donde se puede crear una cuenta y probarla (las notificaciones solo funcionan en el teléfono).",
      enlace: "https://vencimientos-demo.vercel.app",
      capturasMovil: true,
      imagenes: [
        "/proyectos/VENCIMIENTOS/vencimientos1.jpg",
        "/proyectos/VENCIMIENTOS/vencimientos2.jpg",
        "/proyectos/VENCIMIENTOS/vencimientos3.jpg",
        "/proyectos/VENCIMIENTOS/vencimientos4.jpg",
        "/proyectos/VENCIMIENTOS/vencimientos5.jpg",
        "/proyectos/VENCIMIENTOS/vencimientos6.jpg",
      ],
    },
    {
      nombre: "Alquiler de autos",
      descripcion:
        "Aplicación web responsive de alquiler de autos, con frontend en React y API REST en Python (Flask) con MySQL. Permite buscar autos por ciudad y fechas libres, reservar (con validación de fechas pasadas o ya ocupadas) y consultar el historial; desde el panel de administración se gestionan la flota y todas las reservas. Login con JWT y permisos por rol (cliente y administrador). Está publicada y funciona en vivo: el frontend y la API en Vercel, y la base de datos en TiDB Cloud (compatible con MySQL). Para probarla podés crear una cuenta o entrar con cliente.demo@example.com / ClienteDemo-2026, o con admin.demo@example.com / AdminDemo-2026 para ver el panel de administración.",
      enlace:
        "https://front-end-autos-abc123.vercel.app",
      imagenes: [
        "/proyectos/AUTOS/autos.png",
        "/proyectos/AUTOS/autos2.png",
        "/proyectos/AUTOS/autos3.png",
        "/proyectos/AUTOS/autos4.png",
        "/proyectos/AUTOS/autos5.png",
        "/proyectos/AUTOS/autos6.png",
        "/proyectos/AUTOS/autos7.png",
      ],
    },
    {
      nombre: "Les Délices",
      descripcion:
            "Sitio web responsive para un restaurante y café de Punta del Este, hecho como proyecto freelance con Vue.js y Tailwind CSS. Muestra la carta con fotos, la historia del local, los horarios, la ubicación en Google Maps y un botón para escribir por WhatsApp. Está pensado primero para el celular, con menú desplegable y secciones a las que se llega desde el menú.",
      enlace: "https://les-delices-front.vercel.app",
      imagenes: [
        "/proyectos/LESDELICES/banner.png",
        "/proyectos/LESDELICES/productos.png",
        "/proyectos/LESDELICES/horarios.png",
        "/proyectos/LESDELICES/historia.png",
        "/proyectos/LESDELICES/contacto.png",
        "/proyectos/LESDELICES/footer.png",
      ],
    },
    {
      nombre: "Sistema de reservas Peluquería",
      descripcion:
        "Sitio de una peluquería con reserva de turnos en línea, hecho con React y una API REST en Node.js, Express y MySQL. Al reservar, el formulario muestra solo los turnos libres del día elegido (de 9 a 18, sin domingos ni horarios pasados) y el servidor controla las mismas reglas. Los clientes reservan sin cuenta; el personal entra a un panel donde ve las reservas (las nuevas aparecen marcadas) y el administrador suma gente al equipo con su rol. Login con JWT. Al probarlo encontré y corregí dos fallas de seguridad: cualquiera podía ver las reservas con los datos de los clientes, y un usuario común podía darse rol de administrador. También le hice un rediseño completo (slider, servicios con precios, menú para celular). Está en línea en Vercel con la base en TiDB Cloud; para ver el panel, entrá por «Acceso del personal» al pie de la página.",
      enlace: "https://peluqueria-theta.vercel.app",
      imagenes: [
        "/proyectos/PELUQUERIA/peluqueria1.png",
        "/proyectos/PELUQUERIA/peluqueria2.png",
        "/proyectos/PELUQUERIA/peluqueria3.png",
        "/proyectos/PELUQUERIA/peluqueria4.png",
        "/proyectos/PELUQUERIA/peluqueria5.png",
        "/proyectos/PELUQUERIA/peluqueria6.png",
      ],
    },
    {
      nombre: "Sistema de ventas",
      descripcion:
        "Sistema de ventas para un local de comida rápida, con una pantalla para cada rol: el cajero arma la orden y la cobra (efectivo, débito, crédito o transferencia), la cocina ve los pedidos y cambia su estado, y el admin gestiona productos y usuarios y mira el reporte del día. Frontend en Vue 3 y API REST en Node.js con Express y MySQL, login con JWT, contraseñas con bcrypt y rutas protegidas por rol. Probándolo en el celular encontré que la pantalla de ventas no se podía desplazar y nunca se llegaba a la orden; lo corregí y renové el punto de venta. Está en línea (Vercel y TiDB Cloud) y en el login hay botones para entrar como admin, cajero o cocina.",
      enlace: "https://ventas-frontend-nu.vercel.app",
      imagenes: [
        "/proyectos/VENTAS/ventas2.png",
        "/proyectos/VENTAS/ventas4.png",
        "/proyectos/VENTAS/ventas5.png",
        "/proyectos/VENTAS/ventas6.png",
        "/proyectos/VENTAS/ventas7.png",
        "/proyectos/VENTAS/ventas8.png",
        "/proyectos/VENTAS/ventas3.png",
        "/proyectos/VENTAS/ventas1.png",
      ],
    },
    {
      nombre: "Veterinaria Guau Guau",
      descripcion:
            "Proyecto de testing manual realizado en equipo para un sistema de gestión veterinaria. Incluyó el diseño y ejecución de casos de prueba, reporte y seguimiento de incidencias, pruebas de regresión y testing exploratorio. Se trabajó de forma colaborativa utilizando Trello para la planificación y control del proceso, y se generó documentación formal con resultados y conclusiones del proyecto.",
      enlace: "https://trello.com/b/xV40CCXv/etapa-3",
      imagenes: [
        "/proyectos/VETERINARIAGUAU/sandiferikson.png",
        "/proyectos/VETERINARIAGUAU/sandiferikson1.png",
        "/proyectos/VETERINARIAGUAU/sandiferikson2.png",
        "/proyectos/VETERINARIAGUAU/trello.png",
        "/proyectos/VETERINARIAGUAU/trello1.png",
        "/proyectos/VETERINARIAGUAU/trello2.png",
        
      ],
    },
  ];

  return (
    <section id="proyectos" className="proyectos">
      <h2>Proyectos</h2>

      <ul>
        {proyectos.map((proyecto, index) => (
          <li key={index} className="proyecto-item">
            {proyecto.imagenes && proyecto.imagenes.length > 0 && (
              <div
                className={`proyecto-carrusel${proyecto.capturasMovil ? " proyecto-carrusel--movil" : ""}`}
              >
                {proyecto.imagenes.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${proyecto.nombre} ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    onClick={() => setModalImg(img)}
                  />
                ))}
              </div>
            )}

            <h3>{proyecto.nombre}</h3>
            <p>{proyecto.descripcion}</p>

            <a href={proyecto.enlace} target="_blank" rel="noopener noreferrer">
              <FaGitlab /> Ver proyecto
            </a>
          </li>
        ))}
      </ul>

      
      {modalImg &&
        createPortal(
          <div className="modal" onClick={() => setModalImg(null)}>
            <button
              className="cerrar"
              onClick={() => setModalImg(null)}
              aria-label="Cerrar"
            >
              &times;
            </button>

            <img
              className="modal-contenido"
              src={modalImg}
              alt="Ampliada"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body
        )}
    </section>
  );
}

export default Proyectos;
