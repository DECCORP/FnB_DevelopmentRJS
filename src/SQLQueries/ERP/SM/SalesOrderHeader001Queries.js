
import moment from "moment";
import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;

export let strSQLItemType = `select Code, [Description] from DataIntLookup where type = 79 and YourReference = 'ItemType'`;

export let strSQLNo = (JobNo, CusNo) => {

    let sql;
    sql = `
    
    SELECT DISTINCT [Customer Item By Project].[Item No_] as [Code],
    [Customer Item By Project].[Description]
    FROM [Customer Item By Project]
    LEFT JOIN [Sales Order Line]
    ON [Customer Item By Project].[Customer No_] = [Sales Order Line].[Sell-to Customer No_]
    AND [Customer Item By Project].[Project No_] = [Sales Order Line].[Job No_]
    where [Customer Item By Project].[Project No_] = '${JobNo}' and
    [Customer Item By Project].[Customer No_] = '${CusNo}'
    ;
    `
    //console.log('strSQLNo : ', sql);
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
    // console.log('strSQLNo: ', sql);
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

export let strTypeOrderReturn =[{value:0,label:"Hóa đơn bán"},{value:1,label:"Bill bán lẻ"}];

export let strSQLPurchasingCode = `select [No_] [Code], [Name] [Description] from Vendor`;
export let strSQLVATBusPostingGroup = `select [Code], [Description] from [VAT Business Posting Group]`;

export let strSQLVATProdPostingGroup = `select [Code], [Description] from [VAT Product Posting Group]`;

export let strSQLCrossReferenceType = `select [Code], [Description] from DataIntLookup where type = 86 and YourReference = 'SOH002CrossReferenceType'`;



export let strSQLDocumentType = `select Code, [Description] from DataIntLookup where type = 85 and YourReference = 'SOHDocumentType'`;

export let strNo = (res) => {
    let sql;
    sql = `select [Code], [Description] +' '+ [Starting No_] as [Description],[Responsibility Center] [ResponsibilityCenter],
    [Source Code] [SourceCode],[Location Code] [LocationCode] from [No_ Series Line] where  [Series Code]=(Select top 1 SalesOrder  from [Number Sequence]) and [Open]=0 and [Type]=0 ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`;

    //console.log(sql);
    return sql;
}

export let strSQLJobNo = `select [No_] [Code], [Name] [Description] from [Project] where [Status] = 3`;



export let strSQLSelltoCustomerNo = `
select [No_] [Code], [Name] [Description]
from [Customer] where [Blocked] = 0 and [No_] != '' 
`;//and [Customer Price Group]='GIABUON'



// export let strSQLLocationCode = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;
export let strSQLSourceCode = (srcOrder) => {
    let sql = `
        SELECT 
            [Code], [Description]
        FROM 
            [Source Code]
        WHERE 1 = 1 ${AccessData.CheckRange(" AND ", "[Code]", srcOrder, 0)}`;

    // Thêm điều kiện bằng AccessData.CheckRange

    // console.log('sql source code', sql);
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
//     console.log(sql);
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
    // console.log('strSQLResponsibilityCenter', sql);  // Kiểm tra câu lệnh SQL
    return sql;
};

export let strSQLCorrection = `select Code, [Description] from DataIntLookup where type = 76 and YourReference = 'Correction'`;


export let strSQLPaymentMethodCode = `select [Code], [Description] from [Payment Method]`;


export let strSQLPaymentTermsCode = `SELECT h.Code, h.Description,l.[Due Date Calculation] [DueDateCalculation],l.[Percent Paid] [PercentPaid],l.[Discount %] [Discount]
FROM [Payment Term] h LEFT JOIN [Payment Terms] l ON h.[Code]=l.[Code]
ORDER BY l.[Due Date Calculation],h.Code`;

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

    // console.log('strSQLCampaignNo: ', sql);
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
            AND [Totaling] = 0 ${AccessData.CheckRange(" AND ", "[Code]", location, 0)}`;

    // Thêm điều kiện bằng AccessData.CheckRange
    //sql += ')';
    //console.log('sql location: ', sql);
    return sql;
}


export let strSQLShiptoPostCode = `select No_ [Code], [Description] from View_SalesLineCampaignBill`;

// export let strSQLCustomerPriceGroup = ` SELECT [Code], [Description] from Customer Price Group where [Code] = Allow Territory Price`;

export let strSQLCurrencyCode = (optWhere) => {
    let sql = `SELECT r.[Code],r.[Name] [Description],r.[Description] [Description2],r.[LCY Currency] [LCYCurrency], isnull((SELECT TOP 1 b.[Relational Exch_ Rate Amount] 
FROM [Currency Exchange Rate] b WITH (NOLOCK) WHERE b.[Currency Code] = r.[Code] AND '${moment(new Date()).format("yyyy-MM-DD 23:59:59")}' >= b.[Starting Date] ORDER BY b.[Starting Date] DESC),1) AS [Factor]
FROM [Currency] r WITH (NOLOCK) 
WHERE 1=1 ${optWhere} 
ORDER BY r.[Code]`;
    return sql;
};



export let strSQLShip = `select Code, [Description] from DataIntLookup where type = 63 and YourReference = 'shipSOH'`;


export let strSQLInvoiceType = `select Code, [Description] from DataIntLookup where type = 84 and YourReference = 'SOH002InvoiceType'`;

export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 81 and YourReference = 'SalesQuoteLine_status'`;
