
import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;

export let strNo = (srcOrder, res) => {
    let sql;
    sql = `select [Starting No_] [Code], [Code] [Description] from [No_ Series Line] where [Series Code]=(Select top 1 Transfer  from [Number Sequence]) and [Type]=0 
    ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)} ${AccessData.CheckRange(" AND ", "[Source Code]", srcOrder, 0)}`;

    //console.log('strNo: ', sql);
    return sql;
}


export let strSQLFromSourceCode = (srcOrder) => {
    let sql;
    sql = `select [Code], [Description] from [Source Code] where 1 = 1 ${AccessData.CheckRange(" AND ", "[Code]", srcOrder, 0)}`
    //console.log('strSQLFromSourceCode: ', sql);
    return sql;
}



export let strSQLFromResponsibilityCenter = (res) => {
    let sql;
    sql = `select [Code], [Name] [Description] from [Responsibility Center] where 1 = 1 ${AccessData.CheckRange(" AND ", "[Code]", res, 0)}`
    //console.log('strSQLFromResponsibilityCenter: ', sql);
    return sql;
}


export let strSQLFromLocationCode = (fromResonsibilityCenter) => {

    let sql = `
        SELECT 
            [Location].[Code] AS [Code], 
            [Location].[Name] AS [Description]
        FROM 
            [Location]
        WHERE 
            [Location].[Responsibility Center] = '${fromResonsibilityCenter}'
    `;
    //console.log('sql location: ', sql);
    return sql;
}


export let strSQLToSourceCode = () => {
    let sql = `
        SELECT 
            [Code], [Description]
        FROM 
            [Source Code]
    `;

    //console.log('strSQLToSourceCode', sql);
    return sql;
};


export let strSQLToResponsibilityCenter = () => {
    let sql;
    sql = `select [Code], [Name] [Description] from [Responsibility Center]`
    //console.log('strSQLToResponsibilityCenter: ', sql);
    return sql;
}

export let strSQLToLocationCode = (toResponsibilityCenter) => {
    let sql = `
        SELECT 
            [Location].[Code] AS [Code], 
            [Location].[Name] AS [Description]
        FROM 
            [Location]
        WHERE 
            [Location].[Responsibility Center] = '${toResponsibilityCenter}'
    `;
    //console.log('strSQLToLocationCode: ', sql);
    return sql;
}


export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 95 and YourReference = 'TransferPlanningStatus'`;