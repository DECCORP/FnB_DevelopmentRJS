import AccessData from "../../../AccessData/AccessData";

const GetQtyPer = async ({ id, pw, ItemCode, UM, Type = 0 }) => {
  if (UM === '') return 1;

  let q = `select * from [Item Unit Of Measure] where [Item No_] = '${ItemCode}' and [Code] = '${UM}'`

  const [ItemUnitOfMeasure] = await AccessData.GetDataBySQL(id, pw, q);

  if (!ItemUnitOfMeasure) {
    return 1;
  } else {
    return ItemUnitOfMeasure['Qty_ per Unit of Measure']
  }
}

export default GetQtyPer;