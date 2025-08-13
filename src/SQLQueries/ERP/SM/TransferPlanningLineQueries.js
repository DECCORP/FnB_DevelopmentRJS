
//import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;

export let strSQLItemNo = (optWhere) => {
        let sql = `SELECT a.[RowID],a.[No_] [Code],a.[No_ 2] [No2],a.[Name] [Description],a.[Description] [Description1],a.[Description 2] [Description2],a.[Account Type] [AccountType],a.[Search Name] 
        [SearchName],a.[Base Unit of Measure] [BaseUnitofMeasure],a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure,a.[Nonstock],
        a.[Inventory Posting Group] [InventoryPostingGroup],a.[Item Category Code] [ItemCategoryCode],a.[Product Group Code] [ProductGroupCode],a.[Sub Group Code] 
        [SubGroupCode],a.[VAT Prod_ Posting Group] VATProdPostingGroup,v.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[Manufacturer Code] [ManufacturerCode],a.[Country of Origin Code] [CountryofOriginCode],a.[Source Code] [SourceCode], 
        a.[Unit Price] [UnitPrice],a.[Unit Cost] UnitCost,a.[Blocked],a.[Posting Date] [PostingDate],a.[Last Date Modified] [LastDateModified],a.[Login ID] [LoginID], 
        ISNULL(v.[VAT %],0) AS VATPer,iu.[Qty_ per Unit of Measure] SalesQtyper,au.[Qty_ per Unit of Measure] PurQtyper,a.[Vendor No_] VendorNo,a.[Visa Issued No_] VisaIssuedNo
        FROM [Item] a WITH(NOLOCK) 
        LEFT JOIN [VAT Posting Setup] v ON a.[VAT Prod_ Posting Group]=v.[VAT Prod_ Posting Group] 
        LEFT JOIN [Item Unit of Measure] iu WITH (NOLOCK) ON a.[No_]=iu.[Item No_] AND a.[Sales Unit of Measure]=iu.[Code] 
        LEFT JOIN [Item Unit of Measure] au WITH (NOLOCK) ON a.[No_]=au.[Item No_] AND a.[Purch_ Unit of Measure]=au.[Code] 
        WHERE a.[Blocked]=0 ${optWhere}
        ORDER BY a.[No_],a.[Name]`;
    return sql;
}      

export let strSQLUnitofMeasure = (No) => {

    let sql;
    sql = `
    
    SELECT DISTINCT [Item Unit of Measure].[Code],
    [Item Unit of Measure].[Description]
    FROM [Item Unit of Measure]
    LEFT JOIN [Customer Item By Project]
    ON [Customer Item By Project].[Item No_] = [Item Unit of Measure].[Item No_]
    where [Item Unit of Measure].[Item No_] = '${No}';
    `
    //console.log('strSQLUnitofMeasure: ', sql);
    return sql;
}


export let strSQLToLocationCode = `SELECT [Location].[Code] AS [Code], [Location].[Name] AS [Description] FROM [Location]`;

export let strSQLFromLocationCode = `SELECT [Location].[Code] AS [Code], [Location].[Name] AS [Description] FROM [Location]`;



 
// export let strSQLServiceOrderNo = `select No_ [Code], [Description] from View_SalesLineCampaignBill where [Club No_] = 'B' and [Item Code] = `; 


export let strSQLServiceOrderNo = (itemNo) => {
    let sql;
    sql = `select No_ [Code], [Description] from [View_SalesLineCampaign] where [Club No_] = 'B' and [Item Code] = '${itemNo}'`;
    //console.log('strSQLServiceOrderNo: ', sql);
    return sql;
}

export let strSQLDocumentType = `select Code, [Description] from DataIntLookup where type = 88 and YourReference = 'SOPHDocumentType'`;


export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 95 and YourReference = 'TransferPlanningStatus'`;