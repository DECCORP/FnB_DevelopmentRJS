import { createContext, useEffect, useState } from "react";
import AccessData from "../../../AccessData/AccessData";

export const SeatListContext = createContext();

function DepartmentStructureLine({ children, departmentStructureCode, departmentStructureVolume, idsql, pwsql, userID, setLoading, setNotic }) {
    const [seatList, setSeatList] = useState([]); // danh sách chỗ ngồi có thể chọn

    const GetList = async () => {
        setLoading(true);
        let strSQL = `SELECT RowID, DocumentNo, Code, Name, [Index], LastDateModified, LastUserModified, LoginID FROM DepartmentStructureLine 
        WHERE DocumentNo = '${departmentStructureCode}';`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            setSeatList(list);
        }
        setLoading(false);
    }

    useEffect(() => {
        GetList();
    }, [])

    return <SeatListContext.Provider value={{ departmentStructureCode, departmentStructureVolume, idsql, pwsql, userID, seatList, GetList, setLoading, setNotic }}>
        {children}
    </SeatListContext.Provider>
}

export default DepartmentStructureLine;