export let strSQLGLAccount = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e`;



export let strSQLGLAccount2 = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e where e.[Account Type]=0 and e.[Blocked]=0`;


export let strSQLGLAccount3 = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e where e.[Account Type]=0 and e.[Blocked]=0 and e.[New Page]=0`;

export let strSQLGLAccount4 = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e where e.[New Page]=0 and e.[Blocked]=0`;


