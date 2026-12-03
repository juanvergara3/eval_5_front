app.controller(
  "RutaControlador",
  function ($scope, RutaServicio, TipoServicio, InterconexionServicio) {
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.agregando = false;
    $scope.editando = false;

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

    $scope.guardarRuta = () => {
      const ruta = {
        id: $scope.formRuta.id || 0,
        nombre: $scope.formRuta.nombre,
        ciudad: $scope.ciudadSeleccionada,
        tipo: $scope.formRuta.tipo,
        descripcion: $scope.formRuta.descripcion,
      };

      if ($scope.agregando && !$scope.editando) {
        RutaServicio.agregar(ruta).then(() => {
          $scope.inicializar($scope.ciudadSeleccionada.id);
        });
      } else if ($scope.editando && !$scope.agregando) {
        RutaServicio.modificar(ruta).then(() => {
          $scope.inicializar($scope.ciudadSeleccionada.id);
        });
      } else {
        alert("No puede agregar y editar una ruta al mismo tiempo.");
      }

      $scope.formRuta = {};
      $scope.agregando = false;
      $scope.editando = false;
    };

    $scope.agregar = () => {
      $scope.formRuta = {};
      $scope.agregando = true;
      $scope.editando = false;
    };

    $scope.cancelar = () => {
      $scope.formRuta = {};
      $scope.agregando = false;
      $scope.editando = false;
    };

    $scope.editarRuta = (ruta) => {
      $scope.editando = true;
      $scope.agregando = false;
      $scope.formRuta = {
        id: ruta.id,
        tipo: ruta.tipo,
        nombre: ruta.nombre,
        descripcion: ruta.descripcion,
      };
    };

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
