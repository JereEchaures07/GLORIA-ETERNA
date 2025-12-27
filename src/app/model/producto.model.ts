export interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: string;
    disponible?: boolean;
    cantidad?: number;
    categoria: string;

    destacado?: number;
    oferta?: number;
    novedades?: number;

    talle?: string;
    jugador?: string;
}
