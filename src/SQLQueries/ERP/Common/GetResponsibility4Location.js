import AccessData from "../../../AccessData/AccessData"

async function GetResponsibility4Location({ id, pw, code }) {
  let [response] = await AccessData.GetDataBySQL(id, pw, `select [Responsibility Center] from Location where Code = '${code}'`);
  return response["Responsibility Center"]
}

export default GetResponsibility4Location