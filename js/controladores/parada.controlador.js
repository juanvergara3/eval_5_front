app.controller(
  "ParadaControlador",
  function ($scope, ParadaServicio, InterconexionServicio) {
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.agregando = false;

    $scope.paradas = [];
    $scope.formParada = {};

    InterconexionServicio.onRutaChange((ruta) => {
      $scope.$applyAsync(() => {
        $scope.rutaSeleccionada = ruta;
        if (ruta) {
          $scope.inicializar($scope.rutaSeleccionada.id);
        } else {
          $scope.paradas = [];
        }
      });
    });

    InterconexionServicio.onCiudadChange((ciudad) => {
      $scope.paradas = [];
      $scope.rutaSeleccionada = null;
    });

    $scope.inicializar = (idParada) => {
      ParadaServicio.listarPorRuta(idParada).then((data) => {
        $scope.paradas = data.map((paradaJson) => new Parada(paradaJson));
      });
    };

    $scope.desplegarForm = () => {
      $scope.agregando = true;
    };

    $scope.guardarParada = () => {
      const parada = {
        id: 0,
        orden: 0,
        nombre: $scope.formParada.nombre,
        ruta: $scope.rutaSeleccionada,
        longitud: $scope.formParada.longitud,
        latitud: $scope.formParada.latidud,
        tiempo: $scope.formParada.tiempo,
        descripcion: $scope.formParada.descripcion,
      };

      ParadaServicio.agregar(parada).then(() => {
        $scope.inicializar($scope.rutaSeleccionada.id);
        $scope.formParada = {};
        $scope.agregando = false;
      });
    };

    $scope.cancelar = () => {
      $scope.formParada = {};
      $scope.agregando = false;
    };

    //   $scope.editarIdioma = (idioma) => {
    //     $scope.formIdioma = angular.copy(idioma);
    //   };

    $scope.eliminarRuta = (idRuta) => {
      if (confirm("¿Deseas eliminar esta ruta?")) {
        ParadaServicio.eliminar(idRuta).then((respuesta) => {
          if (respuesta) {
            $scope.inicializar($scope.rutaSeleccionada.id);
          } else {
            alert("No se puedo eliminar la ruta.");
          }
        });
      }
    };
  },
);
