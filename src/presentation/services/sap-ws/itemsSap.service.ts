import { ItemsResultClient } from '../../../config';
import { prisma } from '../../../data/postgres';
import { ItemsResponse } from '../../../domain/interfaces/iServices/iItems';

export class ItemsSapService {
  public readonly items = [];

  public async listItemsWS(args: object) {
    // console.log("Getting list of items from ws")
    const data = await ItemsResultClient(args);
    const objects = JSON.parse( data );

    // console.log( objects )
    const mapItems = objects.map((e: ItemsResponse) => ({
      code: e?.ItemCode,
      name: e?.ItemName,
      whsCode: e?.OnHand,
      onHand: parseInt(e?.OnHand),
      frozenFor: e?.frozenFor === 'Y' ? true : false,
      isActive: e?.validFor === 'Y' ? true : false,
      invntItem: e?.InvntItem === 'Y' ? true : false,
    }));

    try {
      await prisma.products.createMany({
        data: mapItems,
        skipDuplicates: true,
      });

      return objects;
    } catch (error) {
      console.log({ msg: error });
    }
  }
}
