export let strSQLNo = `SELECT e.[No_] Code, e.[Name] Description 
FROM [Item] e 
WHERE Blocked = 0
ORDER BY e.[No_]`


export let strUOF = (no) => {
    let sql= `SELECT DISTINCT [Code],
    [Description],[Qty_ per Unit of Measure] [QtyperUnitofMeasure]
    FROM [Item Unit of Measure]
    where [Item Unit of Measure].[Item No_] = '${no}';`
    return sql;
}


export let strVATBus = `SELECT [Code] Code, [Description] Description
FROM [VAT Business Posting Group]
ORDER BY Code`;

export let strVATProd = `SELECT [Code] Code, [Description] Description
FROM [VAT Product Posting Group]
ORDER BY Code`;

export let strPurCode = `SELECT [No_] Code, [Name] Description
FROM [Vendor]
WHERE Blocked = 0 AND [No_] != ''
ORDER BY Code`;

export let strTypePOI =[{value:0,label:"SP mua"},{value:1,label:"SP Khuyến mãi"},{value:2,label:"Chiết khấu thương mại"},
    {value:-1,label:"SP ký gửi"}];

export let strSQLItem = (optWhere) => {
    let sql = `SELECT a.[RowID],a.[No_] [Code],a.[No_ 2] [No2],a.[Name] [Description],a.[Description] [Description1],a.[Description 2] [Description2],a.[Account Type] [AccountType],a.[Search Name] 
        [SearchName],a.[Base Unit of Measure] [BaseUnitofMeasure],a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure,a.[Nonstock],
        a.[Inventory Posting Group] [InventoryPostingGroup],a.[Item Category Code] [ItemCategoryCode],a.[Product Group Code] [ProductGroupCode],a.[Sub Group Code] 
        [SubGroupCode],a.[VAT Prod_ Posting Group] VATProdPostingGroup,v.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[Manufacturer Code] [ManufacturerCode],a.[Country of Origin Code] [CountryofOriginCode],a.[Source Code] [SourceCode], 
        a.[Unit Price] [UnitPrice],a.[Unit Cost] UnitCost,a.[Blocked],a.[Posting Date] [PostingDate],a.[Last Date Modified] [LastDateModified],a.[Login ID] [LoginID], 
        ISNULL(v.[VAT %],0) AS VATPer,au.[Qty_ per Unit of Measure] PurQtyper,a.[Vendor No_] VendorNo,a.[Visa Issued No_] VisaIssuedNo --,iu.[Qty_ per Unit of Measure] SalesQtyper
        FROM [Item] a WITH(NOLOCK) 
        LEFT JOIN [VAT Posting Setup] v ON a.[VAT Prod_ Posting Group]=v.[VAT Prod_ Posting Group] 
        LEFT JOIN [Vendor] c ON v.[VAT Bus_ Posting Group]=c.[VAT Bus_ Posting Group]
        --LEFT JOIN [Item Unit of Measure] iu WITH (NOLOCK) ON a.[No_]=iu.[Item No_] AND a.[Sales Unit of Measure]=iu.[Code] 
        LEFT JOIN [Item Unit of Measure] au WITH (NOLOCK) ON a.[No_]=au.[Item No_] AND a.[Purch_ Unit of Measure]=au.[Code] 
        WHERE a.[Blocked]=0 ${optWhere}
        ORDER BY a.[No_],a.[Name]`;
    return sql;
}       