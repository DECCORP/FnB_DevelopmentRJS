export let strSQLGLBankAccountNo = ` SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e `;

export let strSQLInternalAndPayment = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e where e.[Account Type]=0 and e.[Blocked]=0;`;

export let strSQLBankPayableAccount = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e where e.[Account Type]=0 and e.[Blocked]=0 and e.[New Page]=0;`;



