app.controller(
  "CiudadControlador",
  function ($scope, CiudadServicio, InterconexionServicio) {
    $scope.ciudades = [];
    $scope.ciudadSeleccionada = null;

    $scope.inicializar = () => {
      CiudadServicio.listar().then((data) => {
        $scope.ciudades = data.map((ciudadJson) => new Ciudad(ciudadJson));
      });
    };

    $scope.seleccionarCiudad = (ciudad) => {
      $scope.ciudadSeleccionada = ciudad;
      InterconexionServicio.setCiudad(ciudad);
    };

    $scope.inicializar();
  },
);
