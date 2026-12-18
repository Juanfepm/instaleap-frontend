import type { RegistroApi, TipoRecurso } from './models/recursos.model';

export const IMAGEN_PERSONAJE = 'assets/images/dummy-personaje.png';

export interface DetalleVista {
  etiqueta: string;
  valor: string;
}

/** Datos resumidos de la tabla junto con el registro original para sus acciones. */
export interface FilaVista {
  id: number;
  tipoRecurso: TipoRecurso;
  registro: RegistroApi;
  nombre: string;
  imagen: string;
  detalles: DetalleVista[];
  estado?: string;
  especie?: string;
  genero?: string;
  origen?: string;
  tipo?: string;
  dimension?: string;
  residentes?: number;
  episodio?: string;
  fecha?: string;
  personajes?: number;
}

/** Adapta un registro de la API a las columnas, sin perder ninguno de sus campos. */
export function prepararFila(registro: RegistroApi): FilaVista {
  const datosBase = { id: registro.id, nombre: registro.name, registro };

  // TypeScript identifica el tipo de recurso por una propiedad exclusiva.
  if ('image' in registro) {
    return {
      ...datosBase,
      tipoRecurso: 'character',
      imagen: registro.image || IMAGEN_PERSONAJE,
      estado: registro.status,
      especie: registro.species,
      genero: registro.gender,
      origen: registro.origin.name,
      detalles: [
        { etiqueta: 'Status', valor: registro.status },
        { etiqueta: 'Species', valor: registro.species },
      ],
    };
  }

  if ('residents' in registro) {
    return {
      ...datosBase,
      tipoRecurso: 'location',
      imagen: 'assets/images/dummy-ubicacion.png',
      tipo: registro.type,
      dimension: registro.dimension,
      residentes: registro.residents.length,
      detalles: [
        { etiqueta: 'Type', valor: registro.type },
        { etiqueta: 'Dimension', valor: registro.dimension },
      ],
    };
  }

  // La fecha completa sigue en registro y en fecha; solo la vista móvil se abrevia.
  const fechaCorta = registro.air_date.replace(/^([A-Za-z]{3})[a-z]+ /, '$1 ');

  return {
    ...datosBase,
    tipoRecurso: 'episode',
    imagen: 'assets/images/dummy-episodio.png',
    episodio: registro.episode,
    fecha: registro.air_date,
    personajes: registro.characters.length,
    detalles: [
      { etiqueta: 'Episode', valor: registro.episode },
      { etiqueta: 'Air date', valor: fechaCorta },
      { etiqueta: 'Characters', valor: String(registro.characters.length) },
    ],
  };
}
