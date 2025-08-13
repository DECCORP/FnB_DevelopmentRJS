import AccessData from "../../../AccessData/AccessData"

/**
 * Check if the value of a column exists in one of the tables
 * @param {*} id 
 * @param {*} pw 
 * @param {*} tables: array of table names 
 * @param {*} column: column name
 * @param {*} value
 * @returns true if exists | false
 */
const isValueExistsInTablesMultiColumn = async ({ id, pw, tables, column, value }) => {
  let strChecked;
  for(let i=0; i<column.length; i++) {
    if(i===0)
    {
      strChecked = ` WHERE [${column[i]}] = '${value[i]}'`
    }
    else{
      strChecked = ` AND [${column[i]}] = '${value[i]}'`

    }
  }
  const body = tables.map(name => 
    `EXISTS (
    SELECT 1 
    FROM [${name}]
    ${strChecked}
)`).join(' OR ');
  const sql = `SELECT
  CASE 
        WHEN ${body}
        THEN 'TRUE'
        ELSE 'FALSE'
    END AS result;
  `
  //console.log(sql)
 const response = await AccessData.GetDataTable(id, pw, sql);

  return response.value[0][0].result
}

export default isValueExistsInTablesMultiColumn