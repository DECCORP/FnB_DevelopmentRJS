import AccessData from "../AccessData/AccessData";

export let strSQLNo = `SELECT l.[Code], l.[Starting No_] [Description], l.[Responsibility Center] [ResponsibilityCenter], 
l.[Location Code] [LocationCode], l.[Source Code] [SourceCode] 
FROM [No_ Series Line] l WHERE [Series Code] IN (Select top 1PurchaseOrder  from [Number Sequence]) 
and [Open] = 0 and l.[Proposal No_] != '' and [Type] = 0
`;
export let strSQLVendor = `select [No_] [Code], [Name] [Description] from [Vendor] where Blocked = 0
`;

export let strSQLLocationCode = (ResponsibilityCenter, Location) => {
    if (!ResponsibilityCenter) return null;
    return `SELECT e.Code, e.Name Description, e.[Source Code], e.Address, e.City, e.[Phone No_]
    FROM Location e
    WHERE e.[Responsibility Center] = ${ResponsibilityCenter}
    ${AccessData.CheckRangeArr(" AND ", "e.[Code]", Location.split("|"), 0)} 
    `
}
export let strSQLJobNo = `select [No_] [Code], [Name] [Description] from [Project]`;

export let strSQLShipmentMethod = `select [Code], [Description] from [Shipment Method]`;
export let strSQLTransportMethod = `select [Code], [Description] from [Transport Method]`;
export let strSQLPaymentMethod = `select [Code], [Description] from [Payment Method]`;
export let strSQLPaymentTerm = `select [Code], [Description] from [Payment Term]`;
export let strSQLCurrency = `select [Code], [Description] from [Currency]`;
export let strSQLPurchaserCode = `select [Code], [Name] [Description] from [Salesperson_Purchaser]`;

export let strSQLSourceCode = (SourceCode) => {
    if (!SourceCode) return null;
    return `SELECT e.Code, e.Description
    FROM [Source Code] e
    WHERE ${AccessData.CheckRangeArr("", "e.Code", SourceCode.split("|"), 0)}`
}

export let strSQLResponsibilityCenter = (ResponsibilityCenter, SourceCode) => {
    if (!ResponsibilityCenter || !SourceCode) return null;
    return `SELECT e.Code, e.Name Description
    FROM [Responsibility Center] e
    WHERE ${AccessData.CheckRangeArr("", "e.[Code]", ResponsibilityCenter.split("|"), 0)}
    AND e.[Source Code] = ${SourceCode}`
}

export let strSQLReasonCode = `select [Code], [Description] from [Reason Code]`;

export let strSQLReceive = `select [Code], [Description] from [DataIntLookup] where [Type] = 63 and YourReference = 'shipSOH'`;
export let strSQLStatus = `select [Code], [Description] from [DataIntLookup] where [Type] = 65 and YourReference = 'TTMH'`;

//Purchase Order Line 002

export let strSQLItemNo = `select [No_] [Code], [Description] [Description] from [Item] where [Symbol Item] = 'VT' and [Blocked] = 0`;

export let strSQLUnitofMeasure = (No) => {
    if (!No) return null;
    return `SELECT e.Code, e.[Description] FROM [Item Unit of Measure] e WHERE e.[Item No_] = '${No}'`
}
export let strSQLDocumentType = `select [Code], [Description] from [DataIntLookup] where [Type] = 67 and YourReference = 'LMH'`;

export let strSQLPurchasingCode = `SELECT e.[No_] Code, e.Name Description FROM [Vendor] e WHERE e.blocked = 0`

export let strSQLVATBusPostingGroup = "SELECT Code, Description FROM [VAT Business Posting Group] ORDER BY Code"

export let strSQLVATProPostingGroup = "SELECT Code, Description FROM [VAT Product Posting Group] ORDER BY Code"

export let strSQLStatusItem = `select [Code], [Description] from DataIntLookup where [Type] = 65 and YourReference = 'TTMH'`