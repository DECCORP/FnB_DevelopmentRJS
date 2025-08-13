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
const isWithValuesColumns = async ({ id, pw, tables1, tables2 }) => {

//   const sql = `SELECT STRING_AGG(CONCAT('[', column_name, ']'), ',') AS result 
//   FROM (
//   SELECT column_name
//   FROM information_schema.columns
//   WHERE table_name = '${tables1}'
//   AND column_name != 'RowID'
//   INTERSECT
//   SELECT column_name
//   FROM information_schema.columns
//   WHERE table_name = '${tables2}'
//   AND column_name != 'RowID'
// ) AS common_columns
//   `

  const sql = `SELECT 
     STRING_AGG(CONCAT(
        '[', column_name, '] ', -- Tên gốc trong []
        '[', 
        REPLACE(
          REPLACE(
            REPLACE(
              REPLACE(
                REPLACE(
                  REPLACE(column_name, '%', 'Per'), '(', ''), ')', ''), '-', ''), '_', ''), ' ', ''
        ), 
        ']' -- Tên đã đổi trong []
    ),',') AS result
FROM (
  SELECT column_name
  FROM information_schema.columns
  WHERE table_name = '${tables1}'
    AND column_name != 'RowID'
  INTERSECT
  SELECT column_name
  FROM information_schema.columns
  WHERE table_name = '${tables2}'
    AND column_name != 'RowID'
) AS common_columns; `
  const response = await AccessData.GetDataTable(id, pw, sql);
  return response.value[0][0].result
}

export default isWithValuesColumns