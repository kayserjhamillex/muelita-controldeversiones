
export interface TipoInsidencia {
  id?: number,
  Dato?: string
}
export interface EstadoIncidencia {
  id?: number,
  Dato?: string
}
export interface CargoUsuario {
  id?: number,
  Nombre?: string,
  Funcion?: string
}
export interface Periodo {
  id?: number,
  Nombre?: string,
  Anio?: string,
  Mes?: string
}
export interface Profesion {
  id?: number,
  Nombre?: string,
  Descripcion?: string,
  Imagen?: string
}
export interface Servicio {
  id?: number,
  Nombre?: string,
  Descripcion?: string,
  Foto?: string
}
export interface IAFA {
  id?: number,
  RazonSocial?: string,
  RUC?: string,
  Direccion?: string,
  Contacto?: string,
  FechaCacelacion?: string
}
