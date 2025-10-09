export class GeneradorDatos {
  static generarUsuario(prefix = 'user') {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `${prefix}_${timestamp}_${random}`;
  }

  static generarPassword(prefix = 'Pass') {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 10);
    const specialChar = '!@#$%&*'[Math.floor(Math.random() * 7)];
    return `${prefix}_${timestamp}_${random}${specialChar}`;
  }

}