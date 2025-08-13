import AccessData from "../../../AccessData/AccessData"

async function GetUnitCost({ id, pw, ItemNo }) {
  try {
    let UnitCost = 0;
    const response = await AccessData.GetDataBySQL(id, pw, `select * from Item where [No_] = '${ItemNo}'`);
    if (response?.length > 0) {
      UnitCost = response[0]["Unit Cost"];
    }

    return UnitCost;
  }
  catch (e) {
    throw new Error(e.message)
  }

}

export default GetUnitCost;