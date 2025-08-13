export let strSQLInventoryPostingGroup = `SELECT e.Code, e.[Description]
FROM [Inventory Posting Group] e 
ORDER BY e.[Code]`

export let strSQLVATProductPostingGroup = `SELECT e.Code, e.[Description]
FROM [VAT Product Posting Group] e 
ORDER BY e.[Code]`

export let strSQLCostingMethod = `SELECT e.Code, e.[Description]
FROM [DataIntLookup] e 
WHERE e.[YourReference] = 'cmt'
ORDER BY e.[Code]`