import moment from "moment";
import AccessData from "../../../AccessData/AccessData";

const GetStockLotNo = async ({ id, pw, ItemNo, FromDate,
  Todate, Amount,
  LocCode = "", SourceCode = "",
  CurrencyCode = "",
  BalAccount = "",
  DocType = -1,
  EntryType = -1, Type = 0,
  Respon = "", LotNo = "", VariantCode = "" }) => {
  let QTY = 0
  try {
    let endOfdate = moment(FromDate).add(1, 'days').subtract(1, 'seconds').format('YYYY-MM-DD');

    let sql = `select sum([Valued Quantity]) Quantity, sum([Cost Actual (LCY)]) CostLCY from [Value Entry] where [Item No_] = '${ItemNo}' and '${endOfdate}' >= [Posting Date] ${AccessData.CheckRange(' and ', '[Source Code]', SourceCode, 0)} ${AccessData.CheckRange(' and ', '[Responsibility Center]', Respon, 0)} ${AccessData.CheckRange(' and ', '[Location Code]', LocCode, 0)}`;

    if (DocType !== -1) {
      sql = `select sum([Valued Quantity]) Quantity, sum([Cost Actual (LCY)]) CostLCY from [Value Entry] where [Item No_] = '${ItemNo}' and '${endOfdate}' >= [Posting Date] ${AccessData.CheckRange(' and ', '[Source Code]', SourceCode, 0)} ${AccessData.CheckRange(' and ', '[Responsibility Center]', Respon, 0)} ${AccessData.CheckRange(' and ', '[Location Code]', LocCode, 0)} and [Document Type] = '${DocType}'`
    }

    if (EntryType !== -1) {
      sql = `select sum([Valued Quantity]) Quantity, sum([Cost Actual (LCY)]) CostLCY from [Value Entry] where [Item No_] = '${ItemNo}' and '${endOfdate}' >= [Posting Date] ${AccessData.CheckRange(' and ', '[Source Code]', SourceCode, 0)} ${AccessData.CheckRange(' and ', '[Responsibility Center]', Respon, 0)} ${AccessData.CheckRange(' and ', '[Location Code]', LocCode, 0)} and [Entry Type] = '${EntryType}'`
    }

    if (LotNo !== "") {
      sql = `select sum([Valued Quantity]) Quantity, sum([Cost Actual (LCY)]) CostLCY from [Value Entry] where [Item No_] = '${ItemNo}' and '${endOfdate}' >= [Posting Date] ${AccessData.CheckRange(' and ', '[Source Code]', SourceCode, 0)} ${AccessData.CheckRange(' and ', '[Responsibility Center]', Respon, 0)} ${AccessData.CheckRange(' and ', '[Location Code]', LocCode, 0)} and [Lot No_] = '${LotNo}'`
    }

    if (VariantCode !== "") {
      sql = `select sum([Valued Quantity]) Quantity, sum([Cost Actual (LCY)]) CostLCY from [Value Entry] where [Item No_] = '${ItemNo}' and '${endOfdate}' >= [Posting Date] ${AccessData.CheckRange(' and ', '[Source Code]', SourceCode, 0)} ${AccessData.CheckRange(' and ', '[Responsibility Center]', Respon, 0)} ${AccessData.CheckRange(' and ', '[Location Code]', LocCode, 0)} and [Variant Code] = '${VariantCode}'`
    }


    const q = await AccessData.GetDataBySQL(id, pw, sql);

    if (q.length < 1) {
      QTY = 0
    } else {
      QTY = AccessData.IsDBNULL(q[0].Quantity, 0)
    }

    return QTY;
  } catch (e) {
    throw new Error(e.message);
  }
}

export default GetStockLotNo;