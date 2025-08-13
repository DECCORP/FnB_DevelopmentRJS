import moment from "moment"
import AccessData from "../../../AccessData/AccessData"
import { getCurrentDate } from "../../../Components/Helpers/filterHelpers"
import GetQtyPer from "./GetQtyPer"

async function CalculateSalesPrice({ id, pw, CusPriceGroup, ItemNo, BaseUnit, Vendor, VAT, DatetimePos }) {
  let SalesPrice = 0
  let UOM_sales = ""
  let Qty_sales = 0

  let Qty_Line = 0
  let UnitPrice = 0

  try {
    let sql = `select * from [Sales Price] where [Item No_] = '${ItemNo}' and [Vendor No_] = '${Vendor}' and [Unit of Measure Code] = '${BaseUnit}' ${CusPriceGroup !== "" ? `and [Sales Code] = '${CusPriceGroup}'` : ''}`;

    if (DatetimePos !== "") {
      sql = `select * from [Sales Price] where [Item No_] = '${ItemNo}' and [Vendor No_] = '${Vendor}' and [Unit of Measure Code] = '${BaseUnit}' ${CusPriceGroup !== "" ? `and [Sales Code] = '${CusPriceGroup}'` : ''} and '${moment(DatetimePos).format('YYYY-MM-DD')}' >= [Starting Date] and [Ending Date] >= '${moment(DatetimePos).format('YYYY-MM-DD')}'`;
    } else {
      sql = `select * from [Sales Price] where [Item No_] = '${ItemNo}' and [Vendor No_] = '${Vendor}' and [Unit of Measure Code] = '${BaseUnit}' ${CusPriceGroup !== "" ? `and [Sales Code] = '${CusPriceGroup}'` : ''} and '${getCurrentDate()}' >= [Starting Date] and [Ending Date] >= '${getCurrentDate()}'`;
    }

    let salesPrice = await AccessData.GetDataBySQL(id, pw, sql);

    if (salesPrice.length > 0) {
      salesPrice = salesPrice[0];
      if (salesPrice["Price Includes VAT"] === 1) {
        UnitPrice = salesPrice["Unit Price"] / (1 + VAT / 100)
      } else {
        UnitPrice = salesPrice["Unit Price"]
      }
    } else {
            const dateCondition = DatetimePos
        ? `'${moment(DatetimePos).format('YYYY-MM-DD')}'`
        : `'${getCurrentDate()}'`;
      let query = `SELECT * FROM [Sales Price] WHERE [Item No_] = '${ItemNo}' AND [Sales Code] = '${CusPriceGroup}' AND [Vendor No_] = '${Vendor}' AND ${dateCondition} >= [Starting Date] AND [Ending Date] >= ${dateCondition}`;

      let salesPrice = await AccessData.GetDataBySQL(id, pw, query);

      if (salesPrice.length > 0) {
        salesPrice = salesPrice[0];
        if (salesPrice["Price Includes VAT"] === 1) {
          UOM_sales = salesPrice["Unit of Measure Code"]
          Qty_sales = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: UOM_sales })
          Qty_Line = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: BaseUnit })
          UnitPrice = Qty_Line * (salesPrice["Unit Price"] / (1 + VAT / 100)) / Qty_sales
          BaseUnit = UOM_sales
        } else {
          UOM_sales = salesPrice["Unit of Measure Code"]
          Qty_sales = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: UOM_sales })
          Qty_Line = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: BaseUnit })
          UnitPrice = Qty_Line * salesPrice["Unit Price"] / Qty_sales
          BaseUnit = UOM_sales
        }
      } else {
                const dateValue = DatetimePos
          ? `'${moment(DatetimePos).format('YYYY-MM-DD')}'`
          : `'${getCurrentDate()}'`;

        let query = `SELECT * FROM [Sales Price] WHERE [Item No_] = '${ItemNo}' AND [Sales Code] = '${CusPriceGroup}' and [Unit of Measure Code] = '${BaseUnit}' AND ${dateValue} >= [Starting Date] AND [Ending Date] >= ${dateValue}`;

        const [salesPrice] = await AccessData.GetDataBySQL(id, pw, query);

        if (salesPrice) {
          if (salesPrice["Price Includes VAT"] === 1) {
            UOM_sales = salesPrice["Unit of Measure Code"]
            Qty_sales = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: UOM_sales })
            Qty_Line = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: BaseUnit })

            UnitPrice = Qty_Line * (salesPrice["Unit Price"] / (1 + VAT / 100)) / Qty_sales
            BaseUnit = UOM_sales
          } else {
            UOM_sales = salesPrice["Unit of Measure Code"]
            Qty_sales = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: UOM_sales })
            Qty_Line = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: BaseUnit })

            UnitPrice = salesPrice["Unit Price"]
          }
        } else {
                   const dateValue = DatetimePos
            ? `'${moment(DatetimePos).format('YYYY-MM-DD')}'`
            : `'${getCurrentDate()}'`;
          let sql = `select * from [Sales Price] where [Item No_] = '${ItemNo}' and [Sales Code] = '${CusPriceGroup}' AND ${dateValue} >= [Starting Date] AND [Ending Date] >= ${dateValue}`;

          const [salesPrice] = await AccessData.GetDataBySQL(id, pw, sql);
          if (salesPrice) {
            if (salesPrice["Price Includes VAT"] === 1) {
              UOM_sales = salesPrice["Unit of Measure Code"];
              Qty_sales = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: UOM_sales })
              Qty_Line = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: BaseUnit })
              UnitPrice = Qty_Line * (salesPrice["Unit Price"] / (1 + VAT / 100)) / Qty_sales
              BaseUnit = UOM_sales
            } else {
              UOM_sales = salesPrice["Unit of Measure Code"]
              Qty_sales = await GetQtyPer({ id, pw, ItemCode: ItemNo, UM: UOM_sales })
              Qty_Line = GetQtyPer({ id, pw, ItemCode: ItemNo, UM: BaseUnit })

              UnitPrice = Qty_Line * SalesPrice["Unit Price"] / Qty_sales
              BaseUnit = UOM_sales
            }
          } else {
            UnitPrice = 0
            // WorkSession.MsgML("Chưa cài đặt giá bán cho hàng hóa {0}", ItemNo)
          }
        }
      }
    }
    SalesPrice = UnitPrice
  } catch (e) {
    SalesPrice = 0
    throw new Error(e);
  }
  return SalesPrice;
}

export default CalculateSalesPrice;