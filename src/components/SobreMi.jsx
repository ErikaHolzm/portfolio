import "../estilos/SobreMi.css";


function SobreMi() {
    return (
      <section id="sobre-mi" className="sobre-mi">
        <h2>Sobre mí</h2>
         
      <p>
        ¡Hola! Soy Erika Holzmann, desarrolladora Full Stack y tester de Maldonado, Uruguay. Hago aplicaciones web y móviles de punta a punta (frontend, API y base de datos) y las pruebo como lo haría alguien que las usa por primera vez: con casos de prueba, testing exploratorio y tests automatizados.
      </p>
      <p>
        Todos mis proyectos están publicados y se pueden probar, y en cada uno documento lo que encuentro al probarlo y cómo lo corrijo.
      </p>
      <p>
        Trabajo con JavaScript y TypeScript (React, React Native, Vue, Node.js y Express), Python con Flask, MySQL y MongoDB, Git y Vercel. Me caracterizo por el compromiso y la atención al detalle, y me gusta entender cómo funciona todo por dentro.
      </p>


      <a href="/ERIKA_HOLZMANN.pdf" download  >
       <button className="boton-descarga">
          📄 Descargar Curriculum
      </button>
      </a>

      </section>
    );
  }
  

  export default SobreMi;
  
