import { Item } from "../entities/items.entity";


export abstract class ItemDatasource {

    abstract getAll(): Promise<Item[]>;


}
