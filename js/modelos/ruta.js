class Ruta {
  constructor(json) {
    this.id = json ? json.id || 0 : 0;
    this.nombre = json ? json.nombre : "";
    this.ciudad = json ? json.ciudad : {};
    this.tipo = json ? json.tipo : {};
    this.descripcion = json ? json.descripcion : "";
  }
}
