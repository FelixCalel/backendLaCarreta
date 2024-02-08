

export interface Cliente {
  
    correlativo: string;
    NIT: string;
    Nombre: string;
    Direccion_Fiscal: string;
    Telefono: string;
    correo: string;
    Direccion_Entrega: string;
    Vendedor_id: number;
    Plazo_Credito: number;
    Lista_precio: number;
    Intactivo: string;
    CodigoVendedor: number;
    NombreVendedor: string;
    validoTo: Date|null;
    
}
