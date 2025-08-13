import AccessData from "../../../AccessData/AccessData";

async function GetInformationValue({ id, pw, ItemNo_, Location,
  VariantCode = "",
  LotNo_ = "", FFAllNotLot = -1 }) {
  let RowDT;
  try {
    let strValue;
strValue = `SELECT A.[Item No_], A.[Variant Code], A.[Lot No_], A.[Expiration Date]
                FROM [Value Entry] A
                WHERE A.[Item No_] = '${ItemNo_}'
                ${AccessData.CheckRange(" AND ", "A.[Location Code]", Location, 0)}
                and A.[Expiration Date] > getdate() group by A.[Item No_],A.[Variant Code],A.[Lot No_],A.[Expiration Date]
                having sum(A.[Valued Quantity])>0
                order by A.[Expiration Date]
                `;

    if (VariantCode !== "") {
      strValue = `SELECT A.[Item No_], A.[Variant Code], A.[Lot No_], A.[Expiration Date]
                FROM [Value Entry] A
                WHERE A.[Item No_] = '${ItemNo_}'
                ${AccessData.CheckRange(" AND ", "A.[Location Code]", Location, 0)} and A.[Variant Code] like '${VariantCode}'
                and A.[Expiration Date] > getdate() group by A.[Item No_],A.[Variant Code],A.[Lot No_],A.[Expiration Date]
                having sum(A.[Valued Quantity])>0
                order by A.[Expiration Date]
                `
    }


    if (LotNo_ !== "") {
      strValue = `SELECT A.[Item No_], A.[Variant Code], A.[Lot No_], A.[Expiration Date]
                FROM [Value Entry] A
                WHERE A.[Item No_] = '${ItemNo_}'
                ${AccessData.CheckRange(" AND ", "A.[Location Code]", Location, 0)} and  A.[Lot No_] like '${LotNo_}'
                and A.[Expiration Date] > getdate() group by A.[Item No_],A.[Variant Code],A.[Lot No_],A.[Expiration Date]
                having sum(A.[Valued Quantity])>0
                order by A.[Expiration Date]
                `
    }

    else if (FFAllNotLot === 1) {
      strValue = `SELECT A.[Item No_], A.[Variant Code], A.[Lot No_], A.[Expiration Date]
                FROM [Value Entry] A
                WHERE A.[Item No_] = '${ItemNo_}'
                ${AccessData.CheckRange(" AND ", "A.[Location Code]", Location, 0)} and  A.[Lot No_] != '' 
                and A.[Expiration Date] > getdate() group by A.[Item No_],A.[Variant Code],A.[Lot No_],A.[Expiration Date]
                having sum(A.[Valued Quantity])>0
                order by A.[Expiration Date]
                `
    }


    // strValue += " and A.[Expiration Date] > getdate()"
    // strValue += " group by A.[Item No_],A.[Variant Code],A.[Lot No_],A.[Expiration Date]"
    // strValue += " having sum(A.[Valued Quantity])>0"
    // strValue += "  order by A.[Expiration Date]"
    let QueryValued = await AccessData.GetDataBySQL(id, pw, strValue);
    if (QueryValued.length > 0) {
      RowDT = QueryValued[0]
    }

    return RowDT
  }
  catch (e) {
    console.error(e);
  }
}

export default GetInformationValue;