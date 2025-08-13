import moment from "moment";
import AccessData from "../AccessData/AccessData";

let strcolin =
    "[Code], [Name], [Description], [Volume], [Images], [LastDateModified], [LastUserModified], [LoginID]";

export const getSQLInsertDepartmentStructure = async (idsql, pwsql, item, fileName, userID) => {
    const listColumn = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "DepartmentStructure",
        strcolin
    );

    let strSql
    if (listColumn) {
        strSql = listColumn.value[0];
        strSql = strSql.replaceAll("_0Code0_", item.Code);
        strSql = strSql.replaceAll("_0Name0_", item.Name);
        strSql = strSql.replaceAll("_0Description0_", item.Description);
        strSql = strSql.replaceAll("_0Volume0_", item.Volume);
        strSql = strSql.replaceAll("_0Images0_", fileName || "");
        strSql = strSql.replaceAll(
            "_0LastDateModified0_",
            moment(new Date()).format("yyyy-MM-DD HH:mm:ss")
        );
        strSql = strSql.replaceAll("_0LastUserModified0_", "");
        strSql = strSql.replaceAll("_0LoginID0_", userID);
    }
    return strSql;
}