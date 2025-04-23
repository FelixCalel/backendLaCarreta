export interface CreateMesaDTO {
    name: string;
    descripcion: string;
    create_at: Date;
    update_at?: Date;
    create_by: number;
    update_by?: number;
    state: boolean;
}

export interface UpdateMesaDTO {
    name?: string;
    descripcion?: string;
    create_at?: Date;
    update_at?: Date;
    create_by?: number;
    update_by?: number;
    state?: boolean;
}

