import { IoIosTrash } from "react-icons/io";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";

function MMLineDelete({
    itemSelect,
    GetListDef,
    PageF,
    setItemSelect,
    docNo
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];

    const [KPIsLine, setKPIsLine] = useState([]);


    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (!KPIsLine || KPIsLine.RowID < 1) {
            result = "Error";
            message += "Bạn chưa chọn dữ liệu để xóa!!!.\r\n";
        }        
        if (result) {
            setLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            let strSql = `DELETE FROM [Mobile Master KPIs Line] WHERE [RowID] = ${KPIsLine.RowID} AND [Document No_]=N'${docNo}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF,docNo);
                // setNotic({
                //     result: "success",
                //     message: `Bạn đã cập nhật ${KPIsLine.Code.toString()} thành công!!!`,
                // });
                setItemSelect([]);
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "success",
                    message: `Lỗi không thể xóa??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    const LoadData = async () => {
        setKPIsLine(itemSelect);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700" 
                   title={<IoIosTrash size={18} color="#fff"  title="Xóa KPIs nhân viên" />}
                    opens="delete-row"
                />
                <Modal.Body
                    name="delete-row"
                    title="Xóa KPIs nhân viên"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa 
                        {"\r\n"}{itemSelect.SalespersonName}
                        {"\r\n"}{itemSelect.KPIsName} 
                        {"\r\n"}???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MMLineDelete;
