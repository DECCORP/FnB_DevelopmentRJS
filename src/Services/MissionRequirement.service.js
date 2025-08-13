import moment from "moment";
import AccessData from "../AccessData/AccessData";

export default class MissionRequirementServices {
  static async getSQLCreate({ idsql, pwsql, objData }) {
    let strcolin =
      "[No],[DocumentDate], [BusinessTripDate], [EmployeeName], [Department], [EmployeeNo], [Position], [Jobtitle], [Area], [Destination], [FromDate], [ToDate], [WorkPurpose]";

    let H = await AccessData.GetListColumnTableDatabase(
      idsql,
      pwsql,
      "MissionRequirement",
      strcolin
    );

    if (H) {
      let strSql = H.value[0];
      strSql = strSql.replaceAll("_0No0_", objData.cbr5Code);
      strSql = strSql.replaceAll("_0BusinessTripDate0_", moment(objData.BusinessTripDate).format("yyyy-MM-DD HH:mm:ss"));
      strSql = strSql.replaceAll("_0Department0_", AccessData.IsDBNULL(objData.Department, ""));
      strSql = strSql.replaceAll("_0EmployeeName0_", AccessData.IsDBNULL(objData.EmployeeName, ""));
      strSql = strSql.replaceAll("_0EmployeeNo0_", AccessData.IsDBNULL(objData.EmployeeNo, ""));
      strSql = strSql.replaceAll("_0Position0_", AccessData.IsDBNULL(objData.Position, ""));
      strSql = strSql.replaceAll("_0Jobtilte0_", AccessData.IsDBNULL(objData.Jobtilte, ""));
      strSql = strSql.replaceAll("_0Area0_", AccessData.IsDBNULL(objData.Area, ""));
      strSql = strSql.replaceAll("_0Destination0_", AccessData.IsDBNULL(objData.Destination, ""));
      strSql = strSql.replaceAll("_0FromDate0_", moment(objData.FromDate).format("yyyy-MM-DD HH:mm:ss"));
      strSql = strSql.replaceAll("_0ToDate0_", moment(objData.ToDate).format("yyyy-MM-DD HH:mm:ss"));
      strSql = strSql.replaceAll("_0WorkPurpose0_", AccessData.IsDBNULL(objData.WorkPurpose, ""));
      return strSql
    }
    else return null;
  }

} 