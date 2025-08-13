export let strSQLArea = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =71 AND e.[YourReference] = 'Area' ORDER BY e.[Code]`;

export let strSQLOrganization = `SELECT e.[OrganizationCode][Code],e.[OrganizationName][Description] FROM [Organization] e ORDER BY e.[OrganizationCode]`;

export let strSQLBlockedReason = `SELECT e.[Code],e.[Description] FROM [Reason Code] e ORDER BY e.[Code]`;

export let strSQLStructureCode = `SELECT e.[Code],e.[Name] [Description],e.[Volume] FROM [DepartmentStructure] e WHERE e.[Blocked]!=1 ORDER BY e.[Code]`;

