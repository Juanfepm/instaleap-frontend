/** Rutas de las tres colecciones de la API. */
export type TipoRecurso = 'character' | 'location' | 'episode';

/** Valores que acepta la API en el parámetro status. */
export type FiltroEstado = 'alive' | 'dead' | 'unknown';

/** Estado y género tal como se reciben en la respuesta de un personaje. */
export type EstadoPersonaje = 'Alive' | 'Dead' | 'unknown';
export type GeneroPersonaje = 'Female' | 'Male' | 'Genderless' | 'unknown';

/** Metadatos comunes de las colecciones paginadas. */
export interface InfoPaginacion {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

/** Respuesta de una colección, con los registros de la página consultada. */
export interface RespuestaApi<T> {
  info: InfoPaginacion;
  results: T[];
}

/** Datos que comparten los tres tipos de registro. */
export interface RegistroBase {
  id: number;
  name: string;
  url: string;
  created: string;
}

/** Referencia a una ubicación, incluida en los personajes. */
export interface ReferenciaUbicacion {
  name: string;
  url: string;
}

/** Todos los campos que devuelve el endpoint character. */
export interface Personaje extends RegistroBase {
  status: EstadoPersonaje;
  species: string;
  type: string;
  gender: GeneroPersonaje;
  origin: ReferenciaUbicacion;
  location: ReferenciaUbicacion;
  image: string;
  episode: string[];
}

/** Todos los campos que devuelve el endpoint location. */
export interface Ubicacion extends RegistroBase {
  type: string;
  dimension: string;
  residents: string[];
}

/** Todos los campos que devuelve el endpoint episode. */
export interface Episodio extends RegistroBase {
  air_date: string;
  episode: string;
  characters: string[];
}

/** Tipo compartido por los registros que maneja la demo. */
export type RegistroApi = Personaje | Ubicacion | Episodio;
