app.controller(
  "RutaControlador",
  function ($scope, RutaServicio, TipoServicio, InterconexionServicio) {
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.agregando = false;

    $scope.rutas = [];
    $scope.tipos = [];
    $scope.formRuta = {};

    InterconexionServicio.onCiudadChange((ciudad) => {
      $scope.$applyAsync(() => {
        $scope.ciudadSeleccionada = ciudad;
        $scope.rutaSeleccionada = null;
        InterconexionServicio.setRuta(null);
        if (ciudad) {
          $scope.inicializar($scope.ciudadSeleccionada.id);
        } else {
          $scope.rutas = [];
        }
      });
    });

    $scope.seleccionarRuta = (ruta) => {
      $scope.rutaSeleccionada = ruta;
      InterconexionServicio.setRuta(ruta);
    };

    $scope.inicializar = (idCiudad) => {
      RutaServicio.listarPorCiudad(idCiudad).then((data) => {
        $scope.rutas = data.map((rutaJson) => new Ruta(rutaJson));
      });

      TipoServicio.listar().then((data) => {
        $scope.tipos = data.map((tipoJson) => new Tipo(tipoJson));
      });
    };

    $scope.desplegarForm = () => {
      $scope.agregando = true;
    };

    $scope.guardarRuta = () => {
      const ruta = {
        id: 0,
        nombre: $scope.formRuta.nombre,
        ciudad: $scope.ciudadSeleccionada,
        tipo: $scope.formRuta.tipo,
        descripcion: $scope.formRuta.descripcion,
      };

      RutaServicio.agregar(ruta).then(() => {
        $scope.inicializar($scope.ciudadSeleccionada.id);
        $scope.formRuta = {};
        $scope.agregando = false;
      });
    };

    $scope.cancelar = () => {
      $scope.formRuta = {};
      $scope.agregando = false;
    };

    //   $scope.editarIdioma = (idioma) => {
    //     $scope.formIdioma = angular.copy(idioma);
    //   };

    $scope.eliminarRuta = (idRuta) => {
      if (confirm("¿Deseas eliminar esta ruta?")) {
        RutaServicio.eliminar(idRuta).then((respuesta) => {
          if (respuesta) {
            $scope.inicializar($scope.ciudadSeleccionada.id);
          } else {
            alert("No se puedo eliminar la ruta.");
          }
        });
      }
    };
  },
);
