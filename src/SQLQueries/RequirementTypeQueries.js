export let strSQLProcessGroup = `SELECT e.[No] [Code],e.[Name] [Description] FROM [Process Group] e`;

export let GetMaxVersion = (no) => {
    //let result = ({value:[]});
    let strSQL = `SELECT ISNULL(Max([Version]),0) [MaxVersion] FROM [RequirementType] WHERE [No] = '${no}'`;
    return strSQL
  }
export let strSQLCheckProcessStep = (docNo,Version) => `SELECT [No] [Code], [Description]  FROM [ProcessStep]
WHERE [ProcessNo]='${docNo}' and [Version]='${Version}'`

export let strSQLCheckCountRequirementType = (No) => `select count(*) [Count] from [RequirementType]
WHERE [No]='${No}'`




