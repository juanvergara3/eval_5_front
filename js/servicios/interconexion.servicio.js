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
