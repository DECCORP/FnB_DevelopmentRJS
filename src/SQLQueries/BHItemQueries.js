export let strSQLNo = (ItemGroup1) => {
  return `SELECT e.[Code], e.[Description] FROM [No_ Series Line] e 
WHERE [Series Code] IN (SELECT [Item] FROM [Number Sequence] where [Sub Group Code] = ${ItemGroup1})`;
};

export let strSQLItemCategory = `SELECT e.[Code], e.[Description] FROM [Item Category] e ORDER BY e.[Code]`;

export let strSQLClasses = `SELECT e.[Code], e.[Name] as [Description] FROM [Classes] e ORDER BY e.[Code]`;

export let strSQLItemSubGroup1 = `SELECT e.[Code], e.[Description] FROM [Item Sub group 1] e ORDER BY e.[Code]`;

export let strSQLProductGroupCode = `SELECT e.[Code], e.[Description] FROM [Item Character Group] e ORDER BY e.[Code]
`;

export let strSQLItemGroup1 = `SELECT e.[Code], e.[Description] FROM [Item Group 1] e ORDER BY e.[Code]
`;
export let strSQLItemGroup3 = `SELECT e.[Code], e.[Description] FROM [Item Group 3] e ORDER BY e.[Code]
`;
export let strSQLItemGroup4 = `SELECT e.[Code], e.[Description] FROM [Item Group 4] e ORDER BY e.[Code]
`;
export let strSQLItemGroup5 = `SELECT e.[Code], e.[Description] FROM [Item Group 5] e ORDER BY e.[Code]
`;
export let strSQLItemGroup7 = `SELECT e.[Code], e.[Description] FROM [Item Group 7] e ORDER BY e.[Code]
`;

export let strSQLManufacturer = `SELECT e.[Code], e.[Name] as [Description] FROM [Manufacturer] e ORDER BY e.[Code]`;
export let strSQLVendor = `SELECT e.[No_] as [Code], e.[Name] as [Description] FROM [Vendor] e 
Where e.[Blocked] = 0 ORDER BY e.[No_]`;
export let strSQLBasic = ``;
export let strSQLSales = ``;
export let strSQLPurch = ``;
export let strSQLVATProductPostingGroup = `SELECT e.[Code], e.[Description] FROM [VAT Product Posting Group] e ORDER BY e.[Code]
`;
export let strSQLInventoryPostingGroup = `SELECT e.[Code], e.[Description] FROM [Inventory Posting Group] e ORDER BY e.[Code]
`;
export let strSQLStatus = `SELECT e.[Code], e.[Description] FROM [DataIntLookup] e where e.[Type] = 0 and e.[YourReference] = 'ite' ORDER BY e.[Code]
`;
export let strSQLDeleteItem = ``;
//Query danh mục quy cách
export let strSQLUnitMeasures = (No) => {
  return `select i.[Item No_] [ItemNo], i.[Code], i.[Qty_ per Unit of Measure] [QtyperUnitofMeasure], i.[Description], i.[Type],i.[LoginID], 
    i.[Status], i.[Last Date Modified] [LastDateModified], i.[RowID],u.[Description] [Name]
    from [Item Unit of Measure] i LEFT JOIN [Unit of Measure] u ON i.[Code]=u.[Code]
    Where i.[Item No_] = '${No}' 
    Order By i.[RowID]`;
};

export let strSQLItemUMCode = `select distinct I.Code, I.[Description] 
from [Item Unit of Measure] I `;
export let strSQLStatusUM = `SELECT e.[Code], e.[Description] FROM [DataIntLookup] e 
where e.[Type] = 58 and e.[YourReference] = 'campaignBlock' and (e.Code = 0 or e.Code = 2) ORDER BY e.[Code]
`;

//Query danh mục giá bán
export let strSQLSalePrice = (Item_No) => {
  return `select S.RowID, S.[Item No_] [ItemNo], S.[Unit of Measure Code] [UnitofMeasureCode],	
  S.[Sales Type] [SalesType],u.[Description] [UOMName],S.[Qty_ per Unit of Measure] [QtyperUnitofMeasure],
  S.[Sales Code] [SalesCode],	S.[Unit Price] [UnitPrice],	S.[Starting Date] [StartingDate],	
  S.[Ending Date] [EndingDate],	S.[Lot No_] [LotNo],	S.[Vendor No_] [VendorNo],	
  S.[Last Date Modified] [LastDateModified],	S.[LoginID] [LoginID]
    from [Sales Price] S
    Left join [Unit of Measure] u on u.Code = S.[Unit of Measure Code]  
    where S.[Item No_] = N'${Item_No}' 
    order by S.RowID`;
};
export let strSQLListItemUMCode = (ItemNo) => {
  return `select I.RowID, I.Code, u.[Description],I.[Qty_ per Unit of Measure] [QtyperUnitofMeasure], 0 as [UnitPrice]
  from [Item Unit of Measure] I LEFT JOIN [Unit of Measure] u ON I.Code=u.[Code]
  where I.[Item No_] = '${ItemNo}'`;
}
export let ListSalesTypeUP = [{value:0,label:"0.Tất cả"},{value:1,label:"1.Nhóm giá bán"},{value:2,label:"2.Khách hàng"}];

export let strSQLSaleType = `select d.Code, d.[Description]
from DataIntLookup d 
where d.[Type] = 15 and d.[YourReference] = 'stype' and Code != 2`;
export let strSQLSaleCodeC = `select [No_] [Code], [Name] [Description]
from Customer `;
export let strSQLSaleCodeCGP = `select [Code], [Description]
from [Customer Price Group]`;
export let strSQLLotNo = `select [No_] [Code], [Name] [Description] from Vendor 
where Blocked = 0`;
//Query danh mục mở sổ
export let strSQLValueEntry = (No) => {
  return `select a.RowID,
  a.[Entry No_] [EntryNo], 
  a.[Item No_] [ItemNo], 
  a.[Posting Date] [PostingDate], 
  a.[Document Date] [DocumentDate], 
  a.[External Document No_] [ExternalDocumentNo], 
  a.[Originally Ordered No_] [OriginallyOrderedNo], 
  a.[Document Type] [DocumentType], 
  a.[Document No_] [DocumentNo], 
  a.[Description] [Description], 
  a.[Source Type] [SourceType], 
  a.[Source No_] [SourceNo], 
  a.[Salespers_ Purch_ Code] [SalespersPurchCode], 
  a.[Currency Code] [CurrencyCode], 
  a.[Return Reason Code] [ReturnReasonCode], 
  a.[Responsibility Center] [ResponsibilityCenter], 
  a.[Location Code] [LocationCode], 
  a.[Item Ledger Entry No_] [ItemLedgerEntryNo], 
  a.[Applies-to Entry] [AppliestoEntry], 
  a.[Valued Quantity] [ValuedQuantity], 
  a.[Invoiced Quantity] [InvoicedQuantity], 
  a.[Cost per Unit] [CostperUnit], 
  a.[Cost per Unit (LCY)] [CostperUnitLCY], 
  a.[Discount Amount] [DiscountAmount], 
  a.[Cost Posted to G_L] [CostPostedtoGL], 
  a.[Cost Posted to G_L (LCY)] [CostPostedtoGLLCY], 
  a.[Sales Actual] [SalesActual], 
  a.[Sales Actual (LCY)] [SalesActualLCY], 
  a.[Cost Actual] [CostActual], 
  a.[Cost Actual (LCY)] [CostActualLCY], 
  a.[Cost Non Inventory] [CostNonInventory], 
  a.[Cost Non Inventory (LCY)] [CostNonInventoryLCY], 
  a.[User ID] [UserID]
  from [Value Entry] a
  where a.[Item No_] = N'${No}'
  order by a.RowID`;
}

export let strSQLCheckValueEntry = (No) => {
  return `select top 1 a.RowID
  from [Value Entry] a
  where a.[Item No_] = N'${No}'`
}
