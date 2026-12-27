// Impacte - inicio: los enlaces antiguos con # de psicologia o de imagen se envian a su pagina
    /* Enlaces antiguos como impacte.org/#servicios apuntaban a secciones de psicología: se envían a /psicologia/ */
    (function () {
      var h = location.hash;
      if (!h || h.length < 2) return;
      var id;
      try { id = decodeURIComponent(h.slice(1)); } catch (e) { id = h.slice(1); }
      var psi = ['inicio','nosotros','servicio-clinica','servicio-educativa','servicio-deportiva','servicio-organizacional','clinica-empresarial','servicios','proceso','como-llegar','clientes','aliados','ubicacion','contacto'];
      if (psi.indexOf(id) !== -1 || /^(servicio|detalle|llegar)-/.test(id)) {
        location.replace('psicologia/' + h);
      } else if (id === 'equipo' || id === 'impacte-con-imagen') {
        location.replace('imagen/' + (id === 'impacte-con-imagen' ? '' : h));
      }
    })();
