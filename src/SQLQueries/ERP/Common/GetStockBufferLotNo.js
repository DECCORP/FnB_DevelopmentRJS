import AccessData from "../../../AccessData/AccessData";

const GetStockBufferLotNo_ = async ({ id, pw, ItemNo, FromDate, Todate, Amount, LocCode = "", SourceCode = "", Respon = "", LotNo_ = "", VariantCode = "", RowID = 0, SalesOrder = "", TransferOrder = "", PurchaseReturnOrder = "", RowTb = "" }) => {
  let qStr = '';
  try {
    if (LotNo_ !== "" && VariantCode !== "") {
    qStr = `SELECT  
      TMaster.[Item No_],
      TMaster.[Variant Code],
      MAX(TMaster.[Qty_ per Unit of Measure]) AS [Qty_ per Unit of Measure],
      TMaster.[Location Code],
      TMaster.[Lot No_],
      SUM(TMaster.Quantity) AS Quantity,
      SUM(TMaster.[Valued Quantity]) AS [Valued Quantity]`;
    } else {
      qStr = `select TMaster.[Item No_],sum(TMaster.Quantity) Quantity,sum(TMaster.[Valued Quantity]) [Valued Quantity]`;
    }
    qStr += " from ( ";
    qStr += "select A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],B.[Lot No_],B.Quantity,";
    qStr += "   (B.Quantity*A.[Qty_ per Unit of Measure]) [Valued Quantity]";
    qStr += "   from [Item Journal Line] A  WITH (NOLOCK) inner join ";
    qStr += "   [Item Journal Line Lot No_] B WITH (NOLOCK) on A.[Document No_]=B.[Document No_] and A.[Line No_]=B.[Line No_] ";
    qStr += "   where 1=1 AND A.[Item No_] = N'" + ItemNo + "' AND A.[Document Type] IN (1) ";

    qStr += AccessData.CheckRange(' AND ', ' A.[Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr += " and B.[Lot No_]='" + LotNo_ + "'";
    }
    if (VariantCode !== "") {
      qStr += "   and A.[Variant Code]='" + VariantCode + "'";
    }

    qStr += "  Union ALL "
    qStr += "   select A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Lot No_],A.Quantity,"
    qStr += "   (A.Quantity*A.[Qty_ per Unit of Measure]) [Valued Quantity]"
    qStr += "   from [Item Journal Line] A  WITH (NOLOCK)  "

    qStr += "   where 1=1 AND A.[Item No_] = N'" + ItemNo + "' AND A.[Document Type] IN (3) ";

    qStr += AccessData.CheckRange(' AND ', 'A.[Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', 'A.[Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRange(' AND ', 'A.[Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr += " and A.[Lot No_]='" + LotNo_ + "'";
    }

    if (VariantCode !== "") {
      qStr += "   and A.[Variant Code]='" + VariantCode + "'";
    }

    qStr += "  Union ALL "
    qStr += "   select B.No_ [Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],B.[Lot No_],"
    qStr += "   B.Quantity - B.[Quantity Shipped] Quantity, (B.Quantity - B.[Quantity Shipped])*B.[Qty_ per Unit of Measure] [Valued Quantity]"
    qStr += " from [Sales Order Header] A WITH (NOLOCK) inner join [Sales Order Line] B WITH (NOLOCK) on A.[No_] = B.[Document No_]";
    qStr += "   where B.Quantity - B.[Quantity Shipped] >0 AND B.[No_] = N'" + ItemNo + "' "
    qStr += "   AND A.[No_] NOT IN (SELECT [Originally Ordered No_] FROM [Item Journal Header] WITH (NOLOCK) GROUP BY [Originally Ordered No_])"

    qStr += AccessData.CheckRange(' AND ', 'A.[Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', 'A.[Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRangeLike(' AND ', 'B.[Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr.AppendLine(" and B.[Lot No_]='" + LotNo_ + "'")
    }

    if (VariantCode !== "") {
      qStr += " and B.[Variant Code]='" + VariantCode + "'"
    }

    if (SalesOrder !== "") {
      qStr += "   and  A.[No_]<>'" + SalesOrder + "' "
    }

    if (RowID > 0 && RowTb === "Sales Order Line") {
      qStr += "   and B.[RowID] NOT IN (" + RowID + ") "
    }

    qStr += "Union ALL "
    qStr += "select B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], "
    qStr += "   B.[To Location Code] [Location Code],B.[Lot No_],B.Quantity-B.[Quantity Shipped] Quantity, "
    qStr += "   (B.Quantity - B.[Quantity Shipped])*B.[Qty_ per Unit of Measure] [Valued Quantity]"
    qStr += "   from [Transfer Planning Header] A WITH (NOLOCK) inner join [Transfer Planning Line] B WITH (NOLOCK) on A.No_=B.[Document No_]"

    qStr += "   where A.Status > 2 AND A.[Transaction Type] = '0' AND B.[Item No_] = N'" + ItemNo + "' AND (B.Quantity-B.[Quantity Shipped]) >0 ";

    qStr += AccessData.CheckRange(' AND ', ' A.[To Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[To Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRangeLike(' AND ', ' B.[To Location Code]', LocCode, 0);

    qStr += "  Union ALL "
    qStr += "   select B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], "
    qStr += "   B.[To Location Code] [Location Code],B.[Lot No_],B.Quantity-B.[Quantity Shipped] Quantity, "
    qStr += "   (B.Quantity - B.[Quantity Shipped])*B.[Qty_ per Unit of Measure] [Valued Quantity]"
    qStr += "   from [Transfer Planning Header] A WITH (NOLOCK) inner join [Transfer Planning Line] B WITH (NOLOCK) on A.No_=B.[Document No_]"
    qStr += "   where A.[Transaction Type] = '1' AND B.[Item No_] = N'" + ItemNo + "' AND (B.Quantity-B.[Quantity Shipped]) > 0 "

    qStr += AccessData.CheckRange(' AND ', ' A.[To Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[To Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRangeLike(' AND ', ' B.[To Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr += "  and B.[Lot No_]='" + LotNo_ + "'";
    }

    if (VariantCode !== "") {
      qStr += "   and B.[Variant Code]='" + VariantCode + "'"
    }

    if (TransferOrder !== "") {
      qStr += " and A.[No_]<>'" + TransferOrder + "' "
    }

    if (RowID > 0 && RowTb === "Transfer Planning Line") {
      qStr.AppendLine("   and B.[RowID] NOT IN (" + RowID + ") ")
    }

    qStr += "  Union ALL "

    qStr += "   select B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], "

    qStr += "   B.[From Location Code] [Location Code],B.[Lot No_],B.Quantity-B.[Quantity Shipped] Quantity, "

    qStr += "   (B.[Qty_ to Ship]*B.[Qty_ per Unit of Measure]) [Valued Quantity]"

    qStr += "   from [Transfer Order Header] A WITH (NOLOCK) inner join [Transfer Order Line] B WITH (NOLOCK) on A.No_=B.[Document No_]"
    qStr += "   where B.[Item No_] = N'" + ItemNo + "' AND (B.Quantity-B.[Quantity Shipped]) > 0 "

    qStr += AccessData.CheckRange(' AND ', ' A.[From Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[From Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRangeLike(' AND ', ' A.[From Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr += "    and B.[Lot No_]='" + LotNo_ + "'";
    }

    if (VariantCode !== "") {
      qStr += "   and B.[Variant Code]='" + VariantCode + "'";
    }

    if (TransferOrder !== "") {
      qStr += " and A.[No_] !='" + TransferOrder + "' ";
    }

    if (RowID > 0 && RowTb === "Transfer Order Line") {
      qStr += "   and B.[RowID] NOT IN (" + RowID + ") ";
    }
    qStr += "  Union ALL "
    qStr += "   select B.No_ [Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],B.[Lot No_],"
    qStr += "   B.Quantity - B.[Quantity Received] Quantity, (B.Quantity - B.[Quantity Received])*B.[Qty_ per Unit of Measure] [Valued Quantity]"
    qStr += "   from [Purchase Return Require Shipping Header] A WITH (NOLOCK) inner join [Purchase Return Require Shipping Line] B WITH (NOLOCK) on A.No_=B.[Document No_]"
    qStr += "   where B.Quantity - B.[Quantity Received] >0 AND B.[No_] = N'" + ItemNo + "'  "

    qStr += AccessData.CheckRange(' AND ', ' A.[Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRangeLike(' AND ', ' A.[Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr += "    and B.[Lot No_]='" + LotNo_ + "'";
    }

    if (VariantCode !== "") {
      qStr += "   and B.[Variant Code]='" + VariantCode + "'";
    }

    if (PurchaseReturnOrder !== "") {
      qStr += " and A.[No_]!='" + PurchaseReturnOrder + "' ";
    }

    if (RowID > 0 && RowTb === "Purchase Return Require Shipping Line") {
      qStr += "   and B.[RowID]Then NOT IN (" + RowID + ") ";
    }

    qStr += "  Union ALL "
    qStr += "   select B.No_ [Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],B.[Lot No_],"
    qStr += "   B.Quantity - B.[Quantity Received] Quantity, (B.Quantity - B.[Quantity Received])*B.[Qty_ per Unit of Measure] [Valued Quantity]"
    qStr += "   from [Purchase Return Order Header] A WITH (NOLOCK) inner join [Purchase Return Order Line] B WITH (NOLOCK) on A.No_=B.[Document No_]"
    qStr += "   where B.Quantity - B.[Quantity Received] >0 AND B.[No_] = N'" + ItemNo + "'  "
    qStr += "   AND A.[No_] NOT IN ( SELECT [Applies-to Doc_ No_] FROM [Purchase Return Require Shipping Header])"

    qStr += AccessData.CheckRange(' AND ', ' A.[Source Code]', SourceCode, 0);

    qStr += AccessData.CheckRange(' AND ', ' A.[Responsibility Center]', Respon, 0);

    qStr += AccessData.CheckRangeLike(' AND ', ' A.[Location Code]', LocCode, 0);

    if (LotNo_ !== "") {
      qStr += "    and B.[Lot No_]='" + LotNo_ + "'";
    }

    if (VariantCode !== "") {
      qStr += "   and B.[Variant Code]='" + VariantCode + "'";
    }

    if (PurchaseReturnOrder !== "") {
      qStr += " and A.[No_]!='" + PurchaseReturnOrder + "' ";
    }

    if (RowID > 0 && RowTb === "Purchase Return Order Line") {
      qStr += "   and B.[RowID] Then NOT IN (" + RowID + ") ";
    }

    qStr += " )TMaster ";

    if (LotNo_ !== "" && VariantCode !== "") {
      qStr += " group by TMaster.[Item No_],TMaster.[Variant Code],TMaster.[Location Code],TMaster.[Lot No_] ";
    } else {
      qStr += " group by TMaster.[Item No_] ";
    }

    const r = await AccessData.GetDataBySQL(id, pw, qStr);
    if (r.length < 1) {
      // Amount = 0
      return 0
    } else {
      // Amount = 0
      return r[0]["Valued Quantity"];
    }
  } catch (err) {
    throw new Error(err.message);
  }
}

export default GetStockBufferLotNo_