app.service("InterconexionServicio", function () {
  let ciudadSeleccionada = null;
  const listeners = [];

  this.get = () => ciudadSeleccionada;

  this.set = (ciudad) => {
    ciudadSeleccionada = ciudad;
    listeners.forEach((fn) => fn(ciudad));
  };

  this.onChange = (fn) => listeners.push(fn);
});
