class Ciudad {
  constructor(json) {
    this.id = json ? json.id || 0 : 0;
    this.nombre = json ? json.nombre : "";
    this.pais = json ? json.pais.nombre : "";
  }
}
