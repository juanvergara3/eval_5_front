app.controller("IdiomaControlador", function ($scope, IdiomaServicio) {
    $scope.idiomas = [];
    $scope.formIdioma = {};

    $scope.inicializar = () => {
        IdiomaServicio.listar().then(
            (data) => {
                $scope.idiomas = data.map(idiomaJson => new Idioma(idiomaJson));
            }
        );
    }

    $scope.editarIdioma = (idioma) => {
        $scope.formIdioma = angular.copy(idioma);
    }

    $scope.eliminarIdioma = (idIdioma) => {
        if (confirm("¿Deseas eliminar este idioma?")) {
            IdiomaServicio.eliminar(idIdioma).then((respuesta) => {
                if (respuesta) {
                    $scope.inicializar();
                } else {
                    alert("No se puedo eliminar el idioma")
                }
            });
        }
    }

    $scope.guardarIdioma = () => {
        var idiomaGuardar = new Idioma($scope.formIdioma);

        if ($scope.formIdioma.id) {
            IdiomaServicio.modificar(idiomaGuardar).then(() => $scope.inicializar());
        } else {
            IdiomaServicio.agregar(idiomaGuardar).then(() => $scope.inicializar());
        }
        $scope.formIdioma = {};
    }

    $scope.cancelar = () => {
        $scope.formIdioma = {};
    }

    $scope.inicializar();
});