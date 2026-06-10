export interface Usuario {
  id?: number,
  Nombre?: string,
  Apellido?: string,
  Correo?: string,
  Celular?: string,
  Documento?: string,
  Colegiatura?: string,
  CodigoEspecialista?: string,
  FechaNacimiento?: Date,
  Contrasenia?: string,
  Codigo?: string,
  Foto?: string,
  GeneroId?: number,
  SedeId?: number,
  TipoDocumentoId?: number,
  TipoUsuarioId?: number,
  EstadoId?: number,
  VinculacionId?: number
}

export interface UsuarioPassword {
  contraseniaActual?: string,
  nuevaContrasenia?: string
}

export interface ResetPassword {
  nuevaContrasenia?: string
}

export interface UsuarioCodigo {
  correo?: string,
  codigoVerificacion?: string
}
