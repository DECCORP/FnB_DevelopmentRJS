export let strSQLAppliesDoc = `SELECT e.[No_] Code, e.[Your Reference] Description 
FROM [Purchase Header] e 
ORDER BY e.[No_]`

export let strSQLBuyFromVendorNo = `SELECT e.[No_] Code, e.Name Description
FROM [Vendor] e
ORDER BY e.[No_]`

export let strSQLPaytoVendorNo = `SELECT e.[No_] Code, e.Name Description
FROM [Vendor] e
ORDER BY e.[No_]`

export let strSQLPurchaserCode = `SELECT e.Code, e.Name Description
FROM [Salesperson_Purchaser] e
ORDER BY e.Code`

export let strSQLLocation = `SELECT e.Code, e.Name Description
FROM [Location] e
ORDER BY e.Code`

export let strSQLSourceCode = `SELECT e.Code, e.Description
FROM [Source Code] e
ORDER BY e.Code`

export let strSQLResponsibilityCenter = `SELECT e.Code, e.Name Description
FROM [Responsibility Center] e
ORDER BY e.Code`

export let strSQLStatus = `SELECT e.[Code], e.[Description]
FROM [DataIntLookup] e
WHERE e.[YourReference] = 'pr' ORDER BY e.[RowID]`