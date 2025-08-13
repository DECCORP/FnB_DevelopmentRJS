import AccessData from "../../../AccessData/AccessData";

async function GetLocationfromRC({ id, pw, RC, Totaling }) {
    // let LocationCode = ""
    try {
let strSQL = `SELECT A.Code, A.[Responsibility Center]
              FROM [Location] A
              WHERE A.[Responsibility Center] = '${RC}'
              AND A.[Totaling] = ${Totaling}`;
        let resQueryLoc = await AccessData.GetDataBySQL(id, pw, strSQL);

        return resQueryLoc.map(row => {
            return row.Code
        }).join('|');
    } catch (e) {
        throw new Error(e.message);
    }
}

export default GetLocationfromRC