
export let GetMaxVersion = (no,Version) => {
    //let result = ({value:[]});
let strSQL = `SELECT ISNULL(MAX([OrderNumber]), 0) AS [MaxOrderNumber]
              FROM [ProcessStep]
              WHERE [ProcessNo] = '${no}' AND [Version] = '${Version}'`;
    return strSQL
  }
