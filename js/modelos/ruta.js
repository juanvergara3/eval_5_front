class Ruta {
  constructor(json) {
    this.id = json ? json.id || 0 : 0;
    this.nombre = json ? json.nombre : "";
    this.tipo = json ? json.tipo.nombre : "";
  }
}
