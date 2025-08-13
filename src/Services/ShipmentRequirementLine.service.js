// import moment from "moment";
// import AccessData from "../AccessData/AccessData";

export default class ShipmentRequirementLineService {

    static getSQLUpdate({report }) {
        let strSql = "UPDATE [ShipmentRequirementLine] set ";
        strSql += "[DocumentName] = N'" + report.DocumentName + "',";
        strSql += "[Abstract] = N'" + report.Abstract + "',";
        strSql += "[Approver] = N'" + report.Approver + "',";
        strSql += "[Signer] = N'" + report.Signer + "',";
        strSql += "[Destination] = N'" + report.Destination + "'";
        strSql += " WHERE [No] = N'"+report.No+"'";
        return strSql;
    }
}