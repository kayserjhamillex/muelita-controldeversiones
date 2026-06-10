export interface FuenteCaptacion {
  id?: number,
  Nombre?: string
}
export interface Afiliacion {
  id?: number,
  Nombre?: string
}
export interface Genero {
  id?: number,
  Nombre?: string
}
export interface TipoDocumento {
  id?: number,
  Nombre?: string
}
export interface GradoInstruccion {
  id?: number,
  Nombre?: string
}
export interface Relacion {
  id?: number,
  Nombre?: string
}
export interface EstadoCita {
  id?: number,
  Nombre?: string
}
export interface EstadoPago {
  id?: number,
  Nombre?: string
}
export interface TipoPago {
  id?: number,
  Nombre?: string
}
export interface TipoUsuario {
  id?: number,
  Nombre?: string
}
export interface EstadoUsuario {
  id?: number,
  Nombre?: string
}
export interface Vnculacion {
  id?: number,
  Nombre?: string
}

export interface RecordatorioCorreo {
  fecha?: string,
  hora?: string,
  numdoc?: string,
  nombrecompleto?: string,
  odontologo?: string,
  lugar?: string,
  extra?: string,
  correo?: string,
  empresa?: string,
  sistema?: string
}
export interface RecordatorioWhatsapp {
  fecha?: string,
  hora?: string,
  numdoc?: string,
  nombrecompleto?: string,
  odontologo?: string,
  lugar?: string,
  extra?: string,
  celular?: string,
  empresa?: string,
  sistema?: string
}
