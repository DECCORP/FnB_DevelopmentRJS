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
const isValueExistsInTables = async ({ id, pw, tables, column, value }) => {
  const body = tables.map(name => `EXISTS (
    SELECT 1 
    FROM [${name}]
    WHERE [${column}] = '${value}'
)`).join(' OR ');
  const sql = `SELECT
  CASE 
        WHEN ${body}
        THEN 'TRUE'
        ELSE 'FALSE'
    END AS result;
  `
  const response = await AccessData.GetDataTable(id, pw, sql);

  return response.value[0][0].result
}

export default isValueExistsInTables