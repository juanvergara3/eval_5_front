app.controller(
  "RutaControlador",
  function ($scope, RutaServicio, InterconexionServicio) {
    $scope.ciudadSeleccionada = null;

    $scope.rutas = [];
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
        // hacer esta cosa tan fea es necesario porque el backend, si para una ciudad hay una sola ruta, devuelve un objeto en lugar de una lista
        // eso hace que hacer data.map de un error
        const lista = Array.isArray(data) ? data : data ? [data] : [];
        $scope.rutas = lista.map((rutaJson) => new Ruta(rutaJson));
      });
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

    //   $scope.guardarIdioma = () => {
    //     var idiomaGuardar = new Idioma($scope.formIdioma);

    //     if ($scope.formIdioma.id) {
    //       RutaServicio.modificar(idiomaGuardar).then(() => $scope.inicializar());
    //     } else {
    //       RutaServicio.agregar(idiomaGuardar).then(() => $scope.inicializar());
    //     }
    //     $scope.formIdioma = {};
    //   };

    //   $scope.cancelar = () => {
    //     $scope.formIdioma = {};
    //   };
  },
);
