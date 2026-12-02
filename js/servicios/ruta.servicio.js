app.service("RutaServicio", function ($http) {
  const URL = "http://localhost:8080/api/rutas/";

  this.listarPorCiudad = (idCiudad) => {
    return $http.get(`${URL}${idCiudad}`).then((respuesta) => respuesta.data);
  };

  // this.agregar = (idioma) => {
  //   return $http.post(URL, idioma).then((respuesta) => respuesta.data);
  // };

  // this.modificar = (idioma) => {
  //   return $http.put(URL, idioma).then((respuesta) => respuesta.data);
  // };

  // this.eliminar = (id) => {
  //   return $http.delete(URL + id).then((respuesta) => respuesta.data);
  // };
});
