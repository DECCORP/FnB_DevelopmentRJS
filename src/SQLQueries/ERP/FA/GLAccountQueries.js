
export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;


export let strSQLTotalling  = (ParentAccount) => {return `select [No_] Code, Name [Description] from [G_L Account] ${ParentAccount && ParentAccount!==""?` 
    WHERE [No_] LIKE N'${ParentAccount}%' AND [No_]!=N'${ParentAccount}'`:``}`};

export let strSQLDebitCredit = `select Code, [Description] from DataIntLookup where type = 37 and YourReference = 'debit_credit'`;

export let strSQLAssset = `select Code, Name [Description] from [G_L Account Balance]`;

export let strSQLProfit = `select Code, Name [Description] from [G_L Company Profit]`;
