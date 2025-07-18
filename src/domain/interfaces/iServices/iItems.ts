export interface ItemsResponse {

    ItemCode: string
    ItemName: string
    WhsCode: string
    OnHand: string
    frozenFor: string
    validFor: string
    InvntItem: string
    Uom?: string;
    InvntryUom?: string
    productionItem?: string
}

export interface ListaMaterialesRow {
    Unit: string
    ItemName: string;
    ParentCode: string;
    Code: string;
    code: string;
    ComponentCode: string;
    ComponentName: string;
    Quantity: number;
    Warehouse: string;
    parentCode: string;
}

