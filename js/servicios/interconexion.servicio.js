// este servicio se crea para poder tener controladores separados que se puedan comunicar entre si
// la idea es que el controlador de rutas pueda reaccionar a un cambio en una variable que normalmente
// solo existiría en el controlador de ciudades (lo mismo para el controlador de paradas y el de rutas)
// esta versión de angular es muy antigua y es muy diferente a lo que yo he trabajado en otros frameworks,
// puntualmente angular 8, react, django y htmx. Buscando en foros, crear un servicio que hiciera las
// veces de 'contexto global' me pareció la mejor solución, porque también estaba la opción de usar
// un rootscope pero no entendí bien como funcionaba.
app.service("InterconexionServicio", function () {
  let ciudadSeleccionada = null;
  let rutaSeleccionada = null;
  const listeners = {
    ciudad: [],
    ruta: [],
  };

  this.getCiudad = () => ciudadSeleccionada;
  this.getRuta = () => rutaSeleccionada;

  this.setCiudad = (ciudad) => {
    ciudadSeleccionada = ciudad;
    listeners.ciudad.forEach((fn) => fn(ciudad));
  };

  this.setRuta = (ruta) => {
    rutaSeleccionada = ruta;
    listeners.ruta.forEach((fn) => fn(ruta));
  };

  this.onCiudadChange = (fn) => listeners.ciudad.push(fn);
  this.onRutaChange = (fn) => listeners.ruta.push(fn);
});
