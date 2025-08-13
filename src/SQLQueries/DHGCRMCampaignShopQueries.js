export let strSQLFFStatusCode = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] = 52 AND e.[YourReference] = 'campaignStatus'
ORDER BY e.[Code]`;