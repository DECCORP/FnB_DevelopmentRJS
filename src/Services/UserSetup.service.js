import moment from "moment";
import AccessData from "../AccessData/AccessData";

class UserSetupServices {
    static async getAllUserActive({ idsql, pwsql }) {
        const strSQL = `Select RowID, [User ID] UserID, [Name], [Email]
        from[User Setup] WHERE [Active] != 104`;

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        return response.value[0];
    }

    static async getUsersWithoutApprovers({ idsql, pwsql, DocumentNo }) {
        let strSQL = "SELECT UrS.RowID, UrS.[User ID] UserID, UrS.[Name], UrS.[Email]";
        strSQL += " FROM [User Setup] UrS";
        strSQL += " WHERE UrS.[Active] != 104";
        strSQL += ` AND NOT EXISTS (SELECT 1 FROM RelatedEmployee RE WHERE RE.UserID = UrS.[User ID] AND RE.DocumentNo = '${DocumentNo}'  AND RE.Role = 2);`;

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        return response.value[0];
    }

    static async getSqlShareUsers({
        idsql,
        pwsql,
        requirementDoc,
        shareUsersList,
        userSelected,
        userID,
    }) {
        let strSQL = "";
        let strcolin = `[DocumentNo],
            [UserID],
            [PostingDate],
            [LoginID],
            [Role]`;
        let H = await AccessData.GetListColumnTableDatabase(
            idsql,
            pwsql,
            "RelatedEmployee",
            strcolin
        );
        for (let i = 0; i < userSelected.length; i++) {
            let isExist = false;
            if (shareUsersList.length > 0) {
                for (let j = 0; j < shareUsersList.length; j++) {
                    if (userSelected[i].UserID === shareUsersList[j].UserID) {
                        isExist = true;
                        if (shareUsersList[j].Role === 0) {
                            strSQL += `UPDATE RelatedEmployee 
                Set Role = 1 
                Where UserID = '${userSelected[i].UserID}' and DocumentNo = N'${requirementDoc.No}'; `;
                            shareUsersList = shareUsersList.toSpliced(j, 1);
                            break;
                        } else {
                            shareUsersList = shareUsersList.toSpliced(j, 1);
                            break;
                        }
                    }
                }
            }
            if (!isExist && H) {
                let SqlInsert = H.value[0];
                SqlInsert = SqlInsert.replaceAll("_0DocumentNo0_", requirementDoc.No);
                SqlInsert = SqlInsert.replaceAll("_0UserID0_", userSelected[i].UserID);
                SqlInsert = SqlInsert.replaceAll(
                    "_0PostingDate0_",
                    moment().format("yyyy-MM-DD HH:mm:ss")
                );
                SqlInsert = SqlInsert.replaceAll("_0LoginID0_", userID);
                SqlInsert = SqlInsert.replaceAll("_0Role0_", 1);
                strSQL += SqlInsert + ";";
            }
            // console.log(userSelected[i], "-", isExist);
        }
        let list = "";
        for (let i = 0; i < shareUsersList.length; i++) {
            if (i === shareUsersList.length - 1)
                list += `'${shareUsersList[i].UserID}'`;
            else list += `'${shareUsersList[i].UserID}', `;
        }
        // console.log("shareUsersList:",shareUsersList);
        // console.log("userSelected:",userSelected);
        if (list.length > 0)
            strSQL += `UPDATE RelatedEmployee 
        Set Role = 0 
        Where UserID in (${list}) and DocumentNo = N'${requirementDoc.No}'; `;

        return strSQL;
    }

    static async getSqlShareApprovers({ idsql, pwsql, shareApprovers, RequirementDocumentNo, userID }) {
        let strSQL = "";
        let strcolin = `[DocumentNo],
            [UserID],
            [PostingDate],
            [LoginID],
            [Role]`;
        let H = await AccessData.GetListColumnTableDatabase(
            idsql,
            pwsql,
            "RelatedEmployee",
            strcolin
        );
        if (H) {
            const getSql = (value) => {
                let SqlInsert = H.value[0];
                SqlInsert = SqlInsert.replaceAll("_0DocumentNo0_", RequirementDocumentNo);
                SqlInsert = SqlInsert.replaceAll("_0UserID0_", value);
                SqlInsert = SqlInsert.replaceAll(
                    "_0PostingDate0_",
                    moment().format("yyyy-MM-DD HH:mm:ss")
                );
                SqlInsert = SqlInsert.replaceAll("_0LoginID0_", userID);
                SqlInsert = SqlInsert.replaceAll("_0Role0_", 2);
                strSQL += SqlInsert + ";";
            }
            shareApprovers.forEach(getSql);
        }
        return strSQL;
    }
}

export default UserSetupServices;
