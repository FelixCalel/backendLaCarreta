export interface ItemsResponse {

    ItemCode: string
    ItemName: string
    WhsCode: string
    OnHand: string
    frozenFor: string
    validFor: string
    InvntItem: string
    empresaId: number
    
}

// frozenFor : Este campo indica si el artículo está "congelado" o no. En el contexto de SAP B1, "congelar" un artículo generalmente significa que el artículo está temporalmente inactivo o no disponible para transacciones. Si frozenFor es "Y", significa que el artículo está congelado (true), y si es "N", el artículo no está congelado (false).

