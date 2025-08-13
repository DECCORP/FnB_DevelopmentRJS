export let strSQLDimensionGroup = `SELECT e.[Code],e.[Description] FROM [Dimension Group] e order by e.[Code] `

export let strSQLTableID = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =64 AND e.[YourReference] = 'tableID' ORDER BY e.[RowID]`;

export let strSQLUnitMeasures = (No) => {
    let strsql = `select d.[Description] [dDimensionValueType],c.[Dimension Code][DimensionCode],c.[Code][Code],c.[Name][Name],c.[Dimension Value Type][DimensionValueType],c.[Totaling][Totaling],c.[Blocked][Blocked],c.[Consolidation Code][ConsolidationCode],c.[Indentation][Indentation],
c.[Global Dimension No_][GlobalDimensionNo],c.[Map-to IC Dimension Code][MaptoICDimensionCode],c.[Map-to IC Dimension Value Code][MaptoICDimensionValueCode],c.[Description][Description],c.[Start Date][StartDate],c.[End Date][EndDate],
c.[CodeP][CodeP],c.[Dimension Value Code][DimensionValueCode],c.[Unit Cost][UnitCost],c.[Department][Department],c.[Employee No_][EmployeeNo],c.[Expense Type][ExpenseType],c.[GL Account No_][GLAccountNo],c.[RowID][RowID],c.[Source Code][SourceCode] From [Dimension Value] c LEFT JOIN [DataIntLookup] d ON c.[Dimension Value Type] = d.[Code] and d.[Type] =21 AND d.[YourReference] = 'dvtype' 
where c.[Dimension Code]= '${No}' Order By c.[RowID]`
    return strsql;
};
export let strSQLCheckValueDimensionValue = (No) => {
    return `select top 1 a.RowID
    from [Dimension Value] a
    where a.[Dimension Code] = N'${No}'`
  }

  export let strSQLGetDataIntLookup = (No) => {
    return `SELECT e.[Description] FROM [DataIntLookup] e 
    Where e.[Type] =64 AND e.[YourReference] = 'tableID' AND e.[Code] = N'${No}'`
  }





