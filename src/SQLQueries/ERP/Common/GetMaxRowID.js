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
const GetMaxRowID = async ({ id, pw, tables }) => {
  const sql = `SELECT IDENT_CURRENT('${tables}') AS result`
  const response = await AccessData.GetDataTable(id, pw, sql);
  return response.value[0][0].result
}

export default GetMaxRowID