
export let strDimensionValueCode = (DimensionCode, tableID) => {
    let sql;
    switch (tableID) {
        // case 2:
        //     sql = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0`
        //     // sql += AccessData.CheckRange(" AND ", "[Source Code]", src, 0);
        //     // sql += AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0);
        //     break;
        case 2:
            sql = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0`;
            break;
        case 3:
            sql = `select [No_] [Code], [Name] [Description] from [Vendor]`
            break;
        case 4:
            sql = `select [No_] [Code], [Name] [Description] from [Item] where [Blocked] = 0`;
            break;
        case 5:
            sql = `select [No_] [Code], [Name] [Description] from [Employee] where [Blocked] = 0`;
            break;
        case 6:
            sql = `select [No_] [Code],[Description] from [Asset]`
            // sql += ` where [Blocked] = 0`;
            break;
        case 7:
            sql = `select [No_] [Code],[Name][Description] from [Contact]`
            // sql += ` where [Blocked] = 0`;
            break;
        case 8:
            sql = `select [No_] [Code],[Name ][Description] from [Project]`
            // sql += ` where [Blocked] = 0`;
            break;
        case 9:
            sql = `select [Code],[Name ][Description] from [Work Shop]`
            // sql += ` where [Blocked] = 0`;
            break;
        case 10:
            sql = `select [Code],[Description] from [Source Code]`
            // sql += ` where [Blocked] = 0`;
            break;
        case 11:
            sql = `select [Code],[Name ][Description] from [Responsibility Center]`
            // sql += ` where [Blocked] = 0`;
            break;
        case 12:
            sql = `select [Code],[Name ][Description] from [Department]`
            // sql += ` where [Blocked] = 0`;
            break;
        default:
            sql = `select [Code], [Dimension Code] [Description] from [Dimension Value] where [Dimension Code] = '${DimensionCode}' and [Dimension Value Type] = 0 and [Blocked] = 0`;
            break;
    }
    return sql;
}
export let strDimensionCode = `select [Code], [Name] [Description] from [Dimension] where [Blocked]=0`;

