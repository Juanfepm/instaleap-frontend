import type { TipoRecurso } from './models/recursos.model';

export interface DetalleVista {
  etiqueta: string;
  valor: string;
}

/** Forma de presentación compartida por las tres colecciones de la demo. */
export interface FilaVista {
  id: number;
  tipoRecurso: TipoRecurso;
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

// Registros ilustrativos locales. No representan una respuesta de la API.
const personajes = [
  { id: 1, nombre: 'Rick Sanchez', estado: 'Alive', especie: 'Human', genero: 'Male', origen: 'Earth (C-137)' },
  { id: 2, nombre: 'Morty Smith', estado: 'Alive', especie: 'Human', genero: 'Male', origen: 'Earth' },
  { id: 3, nombre: 'Summer Smith', estado: 'Alive', especie: 'Human', genero: 'Female', origen: 'Earth' },
  { id: 4, nombre: 'Beth Smith', estado: 'Alive', especie: 'Human', genero: 'Female', origen: 'Earth' },
  { id: 5, nombre: 'Jerry Smith', estado: 'Unknown', especie: 'Human', genero: 'Male', origen: 'Earth' },
  { id: 6, nombre: 'Example character', estado: 'Dead', especie: 'Alien', genero: 'Unknown', origen: 'Unknown' },
];

const ubicaciones = [
  { id: 1, nombre: 'Earth (C-137)', tipo: 'Planet', dimension: 'Dimension C-137', residentes: 27 },
  { id: 2, nombre: 'Citadel of Ricks', tipo: 'Space station', dimension: 'Unknown', residentes: 30 },
  { id: 3, nombre: 'Example dimension', tipo: 'Dimension', dimension: 'Unknown', residentes: 0 },
];

const episodios = [
  { id: 1, nombre: 'Pilot', episodio: 'S01E01', fecha: 'December 2, 2013', personajes: 19 },
  { id: 2, nombre: 'Lawnmower Dog', episodio: 'S01E02', fecha: 'December 9, 2013', personajes: 15 },
  { id: 3, nombre: 'Example episode', episodio: 'S01E03', fecha: 'Unknown', personajes: 0 },
];

export const MUESTRAS_TABLA: Record<TipoRecurso, FilaVista[]> = {
  character: personajes.map(fila => ({
    ...fila,
    tipoRecurso: 'character',
    imagen: 'assets/images/dummy-personaje.png',
    detalles: [
      { etiqueta: 'Status', valor: fila.estado },
      { etiqueta: 'Species', valor: fila.especie },
    ],
  })),
  location: ubicaciones.map(fila => ({
    ...fila,
    tipoRecurso: 'location',
    imagen: 'assets/images/dummy-ubicacion.png',
    detalles: [
      { etiqueta: 'Type', valor: fila.tipo },
      { etiqueta: 'Dimension', valor: fila.dimension },
    ],
  })),
  episode: episodios.map(fila => ({
    ...fila,
    tipoRecurso: 'episode',
    imagen: 'assets/images/dummy-episodio.png',
    detalles: [
      { etiqueta: 'Episode', valor: fila.episodio },
      { etiqueta: 'Air date', valor: fila.fecha },
      { etiqueta: 'Characters', valor: String(fila.personajes) },
    ],
  })),
};
