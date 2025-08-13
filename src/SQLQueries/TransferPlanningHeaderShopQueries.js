import AccessData from "../AccessData/AccessData"

export const strSQLNo = (srcCode, ResponsibilityCenter) => {
    return `SELECT a.Code, a.Description 
    FROM [No_ Series Line] a
    WHERE a.[Series Code] = (Select top 1 Transfer  from [Number Sequence])
    ${AccessData.CheckRangeArr(" AND ", "a.[Source Code]", srcCode.split("|"), 0)}
    ${AccessData.CheckRangeArr(" AND ", "a.[Responsibility Center]", ResponsibilityCenter.split("|"), 0)}
    AND a.Type = 0`
}

export const strSQLFromSourceCode = (srcCode) => {
    return `SELECT a.Code, a.Description
    FROM [Source Code] a
    ${AccessData.CheckRangeArr(" WHERE ", "a.[Code]", srcCode.split("|"), 0)}`
}

export const strSQLFromResponsibilityCenter = (ResponsibilityCenter) => {
    return `SELECT a.Code, a.Name Description
    FROM [Responsibility Center] a
    ${AccessData.CheckRangeArr(" WHERE ", "a.[Code]", ResponsibilityCenter.split("|"), 0)}`
}

export const strSQLLocationCode = (ResponsibilityCenter) => {//to or from location code
    if (!ResponsibilityCenter) return null;
    return `SELECT a.Code, a.Name Description
    FROM [Location] a
    WHERE a.[Responsibility Center] = ${ResponsibilityCenter || ""}`
}

export const strSQLToSourceCode = `SELECT a.Code, a.Description FROM [Source Code] a`

export const strSQLToResponsibilityCenter = `SELECT a.Code, a.Name Description FROM [Responsibility Center] a`