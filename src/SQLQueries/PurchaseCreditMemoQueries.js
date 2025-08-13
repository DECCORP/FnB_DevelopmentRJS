export let strSQLBuyFromVendorNo = `SELECT e.[No_] Code, e.Name Description
FROM [Vendor] e`

export let strSQLPaytoVendorNo = `SELECT e.[No_] Code, e.Name Description
FROM [Vendor] e`

export let strSQLPurchaserCode = `SELECT e.Code, e.Name Description
FROM [Salesperson_Purchaser] e`

export let strSQLLocation = `SELECT e.Code, e.Name Description
FROM [Location] e`

export let strSQLResponsibilityCenter = `SELECT e.Code, e.Name Description
FROM [Responsibility Center] e`

export let strSQLStatus = `SELECT e.[Code], e.[Description]
FROM [DataIntLookup] e
WHERE e.[YourReference] = 'pcm' ORDER BY e.[RowID]`

export let strSQLPaymentMethod = `SELECT e.[Code], e.[Description]
FROM [Payment Method] e`


/// LINE
export let strSQLItemInfo = `SELECT e.[No_][Code], e.[Name][Description] 
FROM [InformationItem] e`

export let strSQLItemUnit = `SELECT e.[Item No_] [Code], e.[Description]
FROM [Item Unit of Measure] e`


export let strSQLPostedInvoice = `SELECT e.[No_] [Code] , e.[Buy-from Vendor No_] [Description]
FROM [Purchase Invoice Header] e`

export let strSQLPostedInvoiceLine = `SELECT e.[No_] [Code] , e.[Document No_] [Description]
FROM [Purchase Invoice Line] e`

export let strSQLBusPosting = `SELECT e.[Code], e.[Description]
FROM [VAT Business Posting Group] e`

export let strSQLProdPosting = `SELECT e.[Code], e.[Description]
FROM [VAT Product Posting Group] e`


export let strSQLDocType = `SELECT e.[Code], e.[Description]
FROM [DataIntLookup] e
WHERE e.[YourReference] = 'LMH' ORDER BY e.[RowID]`