import AccessData from "../AccessData/AccessData";

class ProcessStepTypeServices {
    static async getNameByListNo({ idsql, pwsql, listNo }) {
        const listNoStr = listNo.split(',').map(item => `'${item}'`).join(',');

        let strSQL = `SELECT Name FROM ProcessStepType WHERE No IN (${listNoStr})`;

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        return response.value[0];
    }
}

export default ProcessStepTypeServices;