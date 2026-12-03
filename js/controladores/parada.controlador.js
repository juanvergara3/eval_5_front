app.controller(
  "ParadaControlador",
  function ($scope, ParadaServicio, InterconexionServicio) {
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.agregando = false;
    $scope.editando = false;

    $scope.paradas = [];
    $scope.formParada = {};

    InterconexionServicio.onRutaChange((ruta) => {
      $scope.$applyAsync(() => {
        $scope.rutaSeleccionada = ruta;
        $scope.cancelar();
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
      $scope.cancelar();
    });

    $scope.inicializar = (idParada) => {
      ParadaServicio.listarPorRuta(idParada).then((data) => {
        $scope.paradas = data.map((paradaJson) => new Parada(paradaJson));
      });
    };

    $scope.guardarParada = () => {
      // se pone esto porque la API rechaza cualquier solicitud donde estos 2 valores tengan 4 dígitos o más
      if (
        $scope.formParada.longitud > 999 ||
        $scope.formParada.longitud < -999 ||
        $scope.formParada.latitud > 999 ||
        $scope.formParada.latitud < -999
      ) {
        alert(
          "Los valores latitud y longitud no pueden tener más de 3 dígitos.",
        );
        return;
      }

      const parada = {
        id: $scope.formParada.id || 0,
        orden: $scope.formParada.orden,
        nombre: $scope.formParada.nombre,
        ruta: $scope.rutaSeleccionada,
        longitud: $scope.formParada.longitud,
        latitud: $scope.formParada.latitud,
        tiempo: $scope.formParada.tiempo,
        descripcion: $scope.formParada.descripcion,
      };

      if ($scope.agregando && !$scope.editando) {
        ParadaServicio.agregar(parada).then(() => {
          $scope.inicializar($scope.rutaSeleccionada.id);
        });
      } else if ($scope.editando && !$scope.agregando) {
        ParadaServicio.modificar(parada).then(() => {
          $scope.inicializar($scope.rutaSeleccionada.id);
        });
      } else {
        alert("No puede agregar y editar una parada al mismo tiempo.");
      }

      $scope.formParada = {};
      $scope.agregando = false;
      $scope.editando = false;
    };

    $scope.agregar = () => {
      $scope.formParada = {};
      $scope.agregando = true;
      $scope.editando = false;
    };

    $scope.cancelar = () => {
      $scope.formParada = {};
      $scope.agregando = false;
      $scope.editando = false;
    };

    $scope.editarParada = (parada) => {
      $scope.editando = true;
      $scope.agregando = false;
      $scope.formParada = {
        id: parada.id,
        orden: parada.orden,
        nombre: parada.nombre,
        latitud: parada.latitud,
        longitud: parada.longitud,
        tiempo: parada.tiempo,
        descripcion: parada.descripcion,
      };
    };

    $scope.eliminarParada = (idParada) => {
      if (confirm("¿Deseas eliminar esta parada?")) {
        ParadaServicio.eliminar(idParada).then((respuesta) => {
          if (respuesta) {
            $scope.inicializar($scope.rutaSeleccionada.id);
          } else {
            alert("No se puedo eliminar la parada.");
          }
        });
      }
    };
  },
);
