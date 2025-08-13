export let strSQLAccounttype = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =23 AND e.[YourReference] = 'actype2' ORDER BY e.[Code]`;

export let strSQLMark = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =37 AND e.[YourReference] = 'mark' ORDER BY e.[Code]`;

export let strSQLOrd = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =51 AND e.[YourReference] = 'ord' ORDER BY e.[Code]`;


export let strSQLGLAccount = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e ORDER BY e.[No_]`;

