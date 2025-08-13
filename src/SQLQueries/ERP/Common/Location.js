import AccessData from "../../../AccessData/AccessData";

async function Location({ id, pw, LocationCode }) {
  if (LocationCode != null && LocationCode !== '') {
    let response = await AccessData.GetDataBySQL(id, pw, `select * from Location where Code = '${LocationCode}'`);
    return response[0];
  }
}


export default Location