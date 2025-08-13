import { IoIosTrash } from "react-icons/io";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";

function MasterCoveragePlanDelete({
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

    const [tbMasterCoveragePlan, setTBMasterCoveragePlan] = useState(itemSelect);

    const handleClearMasterCoveragePlan = () => {
        setTBMasterCoveragePlan(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (!itemSelect || itemSelect.RowID < 1) {
            result = "Error";
            message += "Bạn chưa nhập dữ liệu để hủy!!!.\r\n";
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
            let code = tbMasterCoveragePlan.Code;
            let strSql = `UPDATE [Master Coverage Plan] set [Blocked]=1 WHERE [RowID] = ${tbMasterCoveragePlan.RowID} AND [Code] = N'${tbMasterCoveragePlan.Code}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearMasterCoveragePlan();
                setNotic({
                    result: "success",
                    message: `Bạn đã hủy ${tbMasterCoveragePlan.Code.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể hủy??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    const LoadData = async () => {
        setTBMasterCoveragePlan(itemSelect);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700" 
                   title={<IoIosTrash size={18} color="#fff"  title="Hủy tuyến bán hàng" />}
                    opens="delete-row"
                />
                <Modal.Body
                    name="delete-row"
                    title="Hủy tuyến bán hàng"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn hủy {itemSelect.Code}{" "}{itemSelect.Name}{" "}không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MasterCoveragePlanDelete;
