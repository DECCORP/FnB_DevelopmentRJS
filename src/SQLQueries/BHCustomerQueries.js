export let strSQLFFSalesPriceGroup = `SELECT e.Code, e.[Description]
FROM [Customer Price Group] e 
ORDER BY e.[Code]`

export let strSQLFFMasterCoverage = `SELECT e.Code, e.[Name] [Description] FROM [Master Coverage Plan] e ORDER BY e.[Code]`

export let strSQLFilter = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =46 AND e.[YourReference] = 'blocked'
ORDER BY e.[Code]`;

export let strSQLReminderTermsCode = `SELECT e.[Code], e.[Name] [Description],e.[Order Plan ddd] [OrderPlanddd] FROM [Master Coverage Plan] e WHERE e.[Blocked]=0 ORDER BY e.[Code]`
export let strSQLReminderTermsCodeNot0 = `SELECT e.[Code], e.[Name] [Description] FROM [Master Coverage Plan] e WHERE LEN(e.[Code])>0 ORDER BY e.[Code]`

export let strSQLCustomerTemplateCode = `SELECT e.[Code], e.[Description] 
FROM [Customer Template] e 
ORDER BY e.[Code]`

export let strSQLCustomerPriceGroup = `SELECT e.[Code], e.[Description] 
FROM [Customer Price Group] 
e ORDER BY e.[Code]`

export let strSQLPostCode = `SELECT e.[City] [Code], e.[Search City] [Description]
FROM [Post Code] 
e ORDER BY e.[Search City]`

export let strSQLPaymentMethodCode = `SELECT e.[Code], e.[Description]
FROM [Payment Method] 
e ORDER BY e.[Code]`

export let strSQLCustomerPostingGroup = `SELECT e.[Code], e.[Description]
FROM [Customer Posting Group] 
e ORDER BY e.[Code]`

export let strSQLVATBusinessPostingGroup = `SELECT [Code],[Description],[Internal Default] FROM [VAT Business Posting Group] ORDER BY [Code]`

export let strSQLPaymentTermsCode = `SELECT e.[Code], e.[Description]
FROM [Payment Term] 
e ORDER BY e.[Code]`

export let strSQLLocationCode = `SELECT e.[Code], e.[Name] [Description]
FROM [Location] 
e ORDER BY e.[Code]`

export let strSQLSalespersonCode = `SELECT e.[Code], e.[Name] [Description]
FROM [Salesperson_Purchaser] 
e ORDER BY e.[Code]`

export let strSQLRebateCode = `SELECT e.[Code], e.[Description]
FROM [Item Group 1] 
e ORDER BY e.[Code]`