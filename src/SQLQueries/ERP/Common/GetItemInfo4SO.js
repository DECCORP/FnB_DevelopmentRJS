import AccessData from "../../../AccessData/AccessData";

async function GetItemInfo4SO({ id, pw, ItemNo, Qty, QtyPerUnit, PostingDate, CustomerCode = "", CurrencyCode = "", UOM = "", CampaignCode = "", SourceCode = "", Responsibility = "", CustomerPrice = "" }) {
  let result = "";
  let sql = "";

  if (UOM) {
    sql = `EXEC ValidateSO2 @ItemCode = '${ItemNo}', @CurrencyCode = '${CurrencyCode}', @AcceptDate = '${PostingDate}', @CustomerCode = '${CustomerCode}', @MinQuantity = ${Qty * (!QtyPerUnit ? 1 : QtyPerUnit)}, @UOM = '${UOM}', @CampaignCode = '${CampaignCode}', @SourceCode = '${SourceCode}', @Responsibility = '${Responsibility}'`;

    result = await AccessData.GetDataBySQL(id, pw, sql);

    if (!result[0]["Unit Price"]) {
      sql = `EXEC ValidateSO3 @ItemCode = '${ItemNo}', @CurrencyCode = '${CurrencyCode}', @AcceptDate = '${PostingDate}', @CustomerCode = '${CustomerCode}', @MinQuantity = ${Qty * (!QtyPerUnit ? 1 : QtyPerUnit)}, @UOM = '${UOM}', @CampaignCode = '${CampaignCode}', @SourceCode = '${SourceCode}', @Responsibility = '${Responsibility}'`;

      result = await AccessData.GetDataBySQL(id, pw, sql);

      if (!result[0]["Unit Price"]) {
        sql = `EXEC ValidateSO4 @ItemCode = '${ItemNo}', @CurrencyCode = '${CurrencyCode}', @AcceptDate = '${PostingDate}', @CustomerCode = '${CustomerCode}', @MinQuantity = ${Qty * (!QtyPerUnit ? 1 : QtyPerUnit)}, @UOM = '${UOM}', @CampaignCode = '${CampaignCode}', @SourceCode = '${SourceCode}', @Responsibility = '${Responsibility}'`;

        result = await AccessData.GetDataBySQL(id, pw, sql);
      }
    }

  } else {
    sql = `EXEC ValidateSO1 @ItemCode = '${ItemNo}', @CurrencyCode = '${CurrencyCode}', @AcceptDate = '${PostingDate}', @CustomerCode = '${CustomerCode}', @MinQuantity = ${Qty * (!QtyPerUnit ? 1 : QtyPerUnit)}, @UOM = '${UOM}', @CampaignCode = '${CampaignCode}', @SourceCode = '${SourceCode}', @Responsibility = '10000'`; //${Responsibility}
    result = await AccessData.GetDataBySQL(id, pw, sql);

    if (!result[0]["Unit Price"]) {
      sql = `EXEC ValidateSO @ItemCode = '${ItemNo}', @CurrencyCode = '${CurrencyCode}', @AcceptDate = '${PostingDate}', @CustomerCode = '${CustomerCode}', @MinQuantity = ${Qty * (!QtyPerUnit ? 1 : QtyPerUnit)}, @UOM = '${UOM}', @CampaignCode = '${CampaignCode}', @SourceCode = '${SourceCode}', @Responsibility = '${Responsibility}'`;
      result = await AccessData.GetDataBySQL(id, pw, sql);
    }
  }

  return result;
}

export default GetItemInfo4SO;