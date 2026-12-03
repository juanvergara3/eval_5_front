app.controller(
  "RutaControlador",
  function ($scope, RutaServicio, TipoServicio, InterconexionServicio) {
    $scope.ciudadSeleccionada = null;
    $scope.agregando = false;

    $scope.rutas = [];
    $scope.tipos = [];
    $scope.formRuta = {};

    InterconexionServicio.onChange((ciudad) => {
      $scope.$applyAsync(() => {
        $scope.ciudadSeleccionada = ciudad;
        if (ciudad) {
          $scope.inicializar($scope.ciudadSeleccionada.id);
        } else {
          $scope.rutas = [];
        }
      });
    });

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

    //   $scope.eliminarIdioma = (idIdioma) => {
    //     if (confirm("¿Deseas eliminar este idioma?")) {
    //       RutaServicio.eliminar(idIdioma).then((respuesta) => {
    //         if (respuesta) {
    //           $scope.inicializar();
    //         } else {
    //           alert("No se puedo eliminar el idioma");
    //         }
    //       });
    //     }
    //   };
  },
);
