
export interface ClientWS {
    Correlativo: string
    NIT: string
    Nombre: string
    Direccion_Fiscal: string
    Telefono: string
    Correo: string
    Direccion_Entrega: string
    Vendedor_id: number
    Plazo_Credito: string
    Lista_Precio: string
    Inactivo: boolean
    CodigoVendedor: string
    NombreVendedor: string
    validTo: string
    empresaId: number
      
}

  
export interface ClientEntry {
    correlativo: string;
    nit: string;
    name: string;
    address: string;
    phoneNumber: string;
    email: string;
    deliveryAddress: string;
    creditTerm: number;
    mainPriceList: string;
    isActive: boolean;
    companyId: number;
}