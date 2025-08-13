import AccessData from "../AccessData/AccessData";

class ProcessStepServices {
    static async getActivedByRequirementType({ idsql, pwsql, RequirementTypeNo }) {
        let strSQL = "SELECT *";
        strSQL += " FROM ProcessStep";
        strSQL += ` WHERE ProcessNo = '${RequirementTypeNo}'`;
        strSQL += `AND Version = (SELECT Version FROM RequirementType WHERE No = '${RequirementTypeNo}' AND Actived = 1)`;
        strSQL += " ORDER BY OrderNumber";

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        return response.value[0];
    }
}

export default ProcessStepServices;