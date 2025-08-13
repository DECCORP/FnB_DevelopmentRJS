
import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;

export let strSQLItemType = `select Code, [Description] from DataIntLookup where type = 79 and YourReference = 'ItemType'`;


export let strSQLNo = (optWhere) => {
        let sql = `SELECT a.[RowID],a.[No_] [Code],a.[No_ 2] [No2],a.[Name] [Description],a.[Description] [Description1],a.[Description 2] [Description2],a.[Account Type] [AccountType],a.[Search Name] 
        [SearchName],a.[Base Unit of Measure] [BaseUnitofMeasure],a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure,a.[Nonstock],
        a.[Inventory Posting Group] [InventoryPostingGroup],a.[Item Category Code] [ItemCategoryCode],a.[Product Group Code] [ProductGroupCode],a.[Sub Group Code] 
        [SubGroupCode],a.[VAT Prod_ Posting Group] VATProdPostingGroup,v.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[Manufacturer Code] [ManufacturerCode],a.[Country of Origin Code] [CountryofOriginCode],a.[Source Code] [SourceCode], 
        a.[Unit Price] [UnitPrice],a.[Unit Cost] UnitCost,a.[Blocked],a.[Posting Date] [PostingDate],a.[Last Date Modified] [LastDateModified],a.[Login ID] [LoginID], 
        ISNULL(v.[VAT %],0) AS VATPer,iu.[Qty_ per Unit of Measure] SalesQtyper,au.[Qty_ per Unit of Measure] PurQtyper,a.[Vendor No_] VendorNo,a.[Visa Issued No_] VisaIssuedNo
        FROM [Item] a WITH(NOLOCK) 
        LEFT JOIN [VAT Posting Setup] v ON a.[VAT Prod_ Posting Group]=v.[VAT Prod_ Posting Group] 
        LEFT JOIN [Customer] c ON v.[VAT Bus_ Posting Group]=c.[VAT Bus_ Posting Group]
        LEFT JOIN [Item Unit of Measure] iu WITH (NOLOCK) ON a.[No_]=iu.[Item No_] AND a.[Sales Unit of Measure]=iu.[Code] 
        LEFT JOIN [Item Unit of Measure] au WITH (NOLOCK) ON a.[No_]=au.[Item No_] AND a.[Purch_ Unit of Measure]=au.[Code] 
        WHERE a.[Blocked]=0 ${optWhere}
        ORDER BY a.[No_],a.[Name]`;
    return sql;
}      
export let strSQLCustItemByProject = (docno,custno) => {
        let sql = `SELECT a.[Customer No_] CustomerNo,a.[RowID] RowID,a.[Item No_] ItemNo,a.[Project No_] ProjectNo,a.[Vendor No_] VendorNo,a.[Description] Description,a.[Document No_] DocumentNo,
            a.[QAQC Document] QAQCDocument,a.[VISA] VISA,a.[Unit Price] UnitPrice,a.[Total Amount] TotalAmount,a.[Quantity] Quantity,a.[Status] Status,
            a.[Expiration Date] ExpirationDate,a.[Certicate No_] CerticateNo,a.[Qty_ per Unit of Measure] [QtyperUnitofMeasure],
            a.[Estimated Quantity] EstimatedQuantity,a.[Remaining Quantity] RemainingQuantity,a.[Purchased Quantity] PurchasedQuantity,
            a.[Unit of Measure Code] UnitofMeasureCode,a.[Unit Cost] UnitCost,a.[Profit %] Profit,a.[Sales Currency Code] SalesCurrencyCode,a.[Purchase Currency Code] PurchaseCurrencyCode,a.[Currentcy Factor] CurrentcyFactor,
            a.[Location Code] LocationCode,a.[Winning Bid Price] WinningBidPrice,a.[Quota] Quota,a.[Export Quality] ExportQuality,a.[Addad Quantity] AddadQuantity,a.[VISA Date] VISADate,a.[VISA Expiration Date] VISAExpirationDate,
            a.[Responsibility Center] ResponsibilityCenter,a.[Source Code] SourceCode,a.[Currency Factor] CurrencyFactor,a.[Item Type] ItemType,a.[Line No_] [LineNo],a.[Document Type] DocumentType,
            a.[Lot No_] LotNo,a.[Production Date] ProductionDate,a.[Additional %] Additional,a.[Received Quantity] ReceivedQuantity,
            a.[Transfer Quantity] TransferQuantity,a.[Transfer Customer] TransferCustomer,a.[Bid] Bid,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[VAT Amount] VATAmount,a.[Amount Including VAT] AmountIncludingVAT,a.[VAT] VATPer 
            ,i.[Name] ItemName,u.[Description] UnitName,c.[Join] [Join],(isnull(s.[OrderQuantity],0)/isnull(a.[Qty_ per Unit of Measure],1)) [OrderQuantity],((a.[Remaining Quantity]+a.[Received Quantity]+a.[Addad Quantity])-(isnull(s.[OrderQuantity],0)/isnull(a.[Qty_ per Unit of Measure],1))) RemainingQuantity2
            FROM [Customer Item By Project] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] LEFT JOIN [Item Unit of Measure] u ON a.[Item No_]=u.[Item No_] AND a.[Unit of Measure Code]=u.[Code] 
            LEFT JOIN [Customer By Project] c WITH(Nolock) ON a.[Project No_]=c.[No_] AND a.[Customer No_]=c.[Bill-to Customer No_] 
            LEFT JOIN (
                SELECT t.[Job No_],t.[Sell-to Customer No_],t.[No_],SUM(t.[OrderQuantity]) [OrderQuantity]
                FROM (
                    SELECT h.[Job No_],h.[Sell-to Customer No_],l.[No_],SUM(l.[Quantity]*l.[Qty_ per Unit of Measure]) [OrderQuantity] FROM [Sales Order Line] l JOIN [Sales Order Header] h ON h.[No_]=l.[Document No_]
                    WHERE h.[Status] NOT IN (104,404) AND h.[Job No_]=N'${docno}'
                    GROUP BY h.[Job No_],h.[Sell-to Customer No_],l.[No_]
                    UNION ALL 
                    SELECT h.[Job No_],h.[Sell-to Customer No_],l.[No_],SUM(l.[Quantity]*l.[Qty_ per Unit of Measure]) [OrderQuantity] FROM [Sales Order Line Posted] l JOIN [Sales Order Header Posted] h ON h.[No_]=l.[Document No_]
                    WHERE h.[Job No_]=N'${docno}'
                    GROUP BY h.[Job No_],h.[Sell-to Customer No_],l.[No_]    
                ) t GROUP BY t.[Job No_],t.[Sell-to Customer No_],t.[No_] 
            ) s ON a.[Project No_]=s.[Job No_] AND a.[Customer No_]=s.[Sell-to Customer No_] AND a.[Item No_]=s.[No_]
            WHERE a.[Project No_]=N'${docno}' AND a.[Customer No_]=N'${custno}'
            ORDER BY a.[Item No_],a.[RowID]`;
    return sql;
}                       


export let strSQLUnitofMeasure = (No) => {

    let sql;
    sql = `
    
    SELECT DISTINCT [Item Unit of Measure].[Code],
    [Item Unit of Measure].[Description],[Qty_ per Unit of Measure] [QtyperUnitofMeasure]
    FROM [Item Unit of Measure]
    where [Item Unit of Measure].[Item No_] = '${No}';
    `
   //console.log('strSQLUnitofMeasure: ', sql);
    return sql;
}


export let strSQLLotNo = (No, Location) => {

    let sql;
    sql = `
    SELECT DISTINCT [View Item Lot Number].[Lot No_] as [Code],
    [View Item Lot Number].[Description]
    FROM [View Item Lot Number]
    LEFT JOIN [Sales Order Line]
    ON [Sales Order Line].[No_] = [View Item Lot Number].[Item No_] 
    AND [Sales Order Line].[Location Code] = [View Item Lot Number].[Location Code]
    where 
    [View Item Lot Number].[Quantity] > 0 and
    [View Item Lot Number].[Item No_] = '${No}' and
    [View Item Lot Number].[Location Code] = '${Location}';
    `
    //console.log('strSQL Lot No: ', sql);
    return sql;
}



export let strSQLPurchasingCode = `select [No_] [Code], [Name] [Description] from Vendor WHERE [Blocked]=0`;
export let strSQLVATBusPostingGroup = `select [Code], [Description] from [VAT Business Posting Group]`;

export let strSQLVATProdPostingGroup = `select [Code], [Description] from [VAT Product Posting Group]`;

export let strSQLWorkTypeCode = `select [Code], [Description] from [Work Type]`;



export let strSQLCrossReferenceType = `select [Code], [Description] from DataIntLookup where type = 86 and YourReference = 'SOH002CrossReferenceType'`;



export let strSQLDocumentType = `select Code, [Description] from DataIntLookup where type = 80 and YourReference = 'Sales Quote'`;

export let strSQLServiceOrderNo = (No) => {
    let sql = `
        SELECT distinct
        vslc.[No_] AS [Code], 
        vslc.[Description]
    FROM 
        [View_SalesLineCampaign] AS vslc
    LEFT JOIN 
        [Sales Order Line] AS sol
    ON 
        sol.[No_] = vslc.[Item Code]
    WHERE 
    vslc.[Club No_] = 'B' 
    AND vslc.[Sales Type] = 0
    and vslc.[Item Code] = '${No}'
    `;

    //console.log('strSQLServiceOrderNo', sql);  // Kiểm tra câu lệnh SQL
    return sql;
};

export let strNo = (res) => {
    let sql;
    sql = `select [Starting No_] [Code], [Code] [Description] from [No_ Series Line] where  [Series Code]=(Select top 1 SalesOrder  from [Number Sequence]) and [Open]=0 and [Type]=0 ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`;

    ////console.log(sql);
    return sql;
}

export let strSQLJobNo = `select [No_] [Code], [Name] [Description] from [Project] where [Status] = 3`;



export let strSQLSelltoCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;



// export let strSQLLocationCode = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;
export let strSQLSourceCode = (srcOrder) => {
    let sql = `
        SELECT 
            [Code], [Description]
        FROM 
            [Source Code]
        WHERE 1 = 1 ${AccessData.CheckRange(" AND ", "[Code]", srcOrder, 0)}
    `;

    // Thêm điều kiện bằng AccessData.CheckRange
   // //console.log('sql source code', sql);
    return sql;
};


// export let strSQLResponsibilityCenter = (res, refSourceCodeFromSelect) => {
//     let sql = `
//         SELECT 
//             [Responsibility Center].[Code] AS [Code], 
//             [Responsibility Center].[Name] AS [Description]
//         FROM 
//             [Responsibility Center]
//         WHERE 
//           [Source Code] IN (
//                 SELECT [Source Code]
//                 FROM [Sales Quote Header]
//                 WHERE  [Sales Quote Header].[Source Code] = ${refSourceCodeFromSelect}
//     `;
//     // Thêm điều kiện bằng AccessData.CheckRange
//     sql += AccessData.CheckRange(" AND ", "[Sales Quote Header].[Responsibility Center]", res, 0);
//     sql += ')';
//     //console.log(sql);
//     return sql;
// };


export let strSQLResponsibilityCenter = (res, refSourceCodeFromSelect) => {
    let sql = `
        SELECT 
            [Responsibility Center].[Code] AS [Code], 
            [Responsibility Center].[Name] AS [Description]
        FROM 
            [Responsibility Center]
        WHERE 
          [Source Code] = '${refSourceCodeFromSelect}' ${AccessData.CheckRange(" AND ", "[Code]", res, 0)}
    `;
    // Thêm điều kiện bằng AccessData.CheckRange
    // sql += ')';
   // //console.log('strSQLResponsibilityCenter', sql);  // Kiểm tra câu lệnh SQL
    return sql;
};

export let strSQLCorrection = `select Code, [Description] from DataIntLookup where type = 76 and YourReference = 'Correction2'`;


export let strSQLPaymentMethodCode = `select [Code], [Description] from [Payment Method]`;


export let strSQLPaymentTermsCode = `select [Code], [Description] from [Payment Term]`;

export let strSQLShippingAgentCode = `select [Code], Name [Description] from [Shipping Agent]`;


export let strSQLShipmentMethodCode = `select [Code], [Description] from [Shipment Method]`;

export let strSQLSalespersonCode = `  SELECT Code, Name [Description] from Salesperson_Purchaser`;

export let strSQLBilltoCustomerNo = ` SELECT No_ [Code], Name [Description] from Customer where [Blocked] = 0 and [No_] != '' and [Customer Price Group] = 'GIABUON' and [Status] = 1 SELECT No_ [Code], Name [Description] from Customer where [Blocked] = 0 and [No_] != '' and [Customer Price Group] = 'GIABUON' and [Status] = 1`;




export let strSQLInvoiceCustomerCode = ` SELECT No_ [Code], Name [Description] from Customer`;

export let strSQLCampaignNo = (JobNo) => {

    let sql;
    sql = `
    
    SELECT DISTINCT c.[No_] AS [Code], 
                    c.[Description]
    FROM [Campaign] c
    LEFT JOIN [Sales Order Header] s 
    ON s.[Document Date] BETWEEN c.[Starting Date] AND c.[Ending Date]
    where s.[Job No_] = '${JobNo}'
  `

   // //console.log('strSQLCampaignNo: ', sql);
    return sql;
}


export let strSQLLocationCode = (location, refResponsibilityCenterFromSelect) => {

    let sql = `
        SELECT 
            [Location].[Code] AS [Code], 
            [Location].[Name] AS [Description]
        FROM 
            [Location]
        WHERE 
            [Location].[Responsibility Center] = '${refResponsibilityCenterFromSelect}'
            AND [Totaling] = 0 ${AccessData.CheckRange(" AND ", "[Code]", location, 0)}
            
    `;  

    // Thêm điều kiện bằng AccessData.CheckRange
    //sql += ')';
   //console.log('sql location: ', sql);
    return sql;
}



export let strSQLShiptoPostCode = `select No_ [Code], [Description] from View_SalesLineCampaignBill`;

// export let strSQLCustomerPriceGroup = ` SELECT [Code], [Description] from Customer Price Group where [Code] = Allow Territory Price`;

export let  strSQLCurrencyCode = `SELECT Code, [Description] from Currency`;



export let strSQLShip = `select Code, [Description] from DataIntLookup where type = 63 and YourReference = 'shipSOH'`;


export let strSQLInvoiceType = `select Code, [Description] from DataIntLookup where type = 84 and YourReference = 'SOH002InvoiceType'`;

export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 81 and YourReference = 'SalesQuoteLine_status'`;
