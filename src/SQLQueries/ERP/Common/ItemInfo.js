import AccessData from "../../../AccessData/AccessData";

async function getItemInfo({ id, pw, ItemCode }) {
  if (ItemCode !== "") {
    let iNo = ItemCode;
    let sQuery = `SELECT * FROM [Item] WITH(NOLOCK) WHERE [No_] = N'${ItemCode}'`;
    let dataTable = await AccessData.GetDataBySQL(id, pw, sQuery);
    if (dataTable.length > 0) {
      let dataRow = dataTable[0];

      iNo = AccessData.IsDBNULL(dataRow.No, "");
      let I_Blocked = AccessData.IsDBNULL(dataRow.Blocked, 0);
      if (I_Blocked === 1) {
        throw new Error(`Item No '${iNo}' is blocked!`);
      }
      return dataRow;
    }

    throw new Error(`Item No '${iNo}' is not Exist!`);
  }
  else {
    throw new Error(`Item No không thể rỗng!`);
  }
}

export async function UpdSPriceQtyper({ id, pw, ItemNo, UoMCode = "" }) {
  let num = 0;
    let sql;
  sql = `select [Qty_ per Unit of Measure], [Item No_], [Code] from [Item Unit Of Measure] where [Item No_] = '${ItemNo}'`
  if (UoMCode !== "") {
    sql = `select [Qty_ per Unit of Measure], [Item No_], [Code] from [Item Unit Of Measure] where [Item No_] = '${ItemNo}' and [Code] = '${UoMCode}'`
  }

  let dataTable = await AccessData.GetDataBySQL(id, pw, sql);

  if (dataTable.length > 0) {
    try {
      let num2 = dataTable.length - 1;
      let num3 = 0;
      while (true) {
        let num4 = num3;
        let num5 = num2;
        if (num4 <= num5) {
          let sql = `UPDATE [Sales Price] SET [Qty_ per Unit of Measure] = '${dataTable[num3]["Qty_ per Unit of Measure"]}' WHERE [Item No_] = '${dataTable[num3]["Item No_"]}' and [Unit of Measure Code] = '${dataTable[num3]['Code']}'`
          await AccessData.SetDatabase(id, pw, sql);

          num++;
          num3++;
          continue;
        }

        break;
      }
    }
    catch (err) {
      throw new Error(err.message);
    }
  }

  return num;
}

export default getItemInfo;