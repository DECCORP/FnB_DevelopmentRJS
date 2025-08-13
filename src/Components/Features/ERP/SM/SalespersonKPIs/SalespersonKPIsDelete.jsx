import { IoIosTrash } from "react-icons/io";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";

function SalespersonKPIsDelete({
    itemSelect,
    ReloadDataSelected,
    GetListDef,
    PageF,
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];

    const [tbSalespersonKPIs, setTBSalespersonKPIs] = useState(itemSelect);

    const handleClearSalespersonKPIs = () => {
        setTBSalespersonKPIs(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (!itemSelect || itemSelect.RowID < 1) {
            result = "Error";
            message += "Bạn chưa nhập dữ liệu để khóa!!!.\r\n";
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
            let code = tbSalespersonKPIs.Code;
            let strSql = `DELETE FROM [Salesperson_Purchaser_KPIs]WHERE [RowID] = ${tbSalespersonKPIs.RowID} AND [Code] = N'${tbSalespersonKPIs.Code}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearSalespersonKPIs();
                setNotic({
                    result: "success",
                    message: `Bạn đã xóa ${tbSalespersonKPIs.Code.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể xóa??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    const LoadData = async () => {
        setTBSalespersonKPIs(itemSelect);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700" 
                   title={<IoIosTrash size={18} color="#fff"  title="Xóa nhân viên bán hàng DMS" />}
                    opens="delete-row"
                />
                <Modal.Body
                    name="delete-row"
                    title="Xóa nhân viên bán hàng DMS"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa {itemSelect.Code}{" "} {itemSelect.Name}{" "} không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default SalespersonKPIsDelete;
