import { IoIosTrash } from "react-icons/io";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import moment from "moment";

function MMKPIsHeaderDelete({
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
        UserID:UserID,
    } = location.state.params.tb[0];

    const [TBKPIs, setTBKPIs] = useState(itemSelect);

    const handleClearGifGroup = () => {
        setTBKPIs(itemSelect);
    };

    const n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (!itemSelect || itemSelect.RowID < 1) {
            result = "Error";
            message += "Bạn chưa chọn dữ liệu để hủy!!!.\r\n";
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
            let code = TBKPIs.No;
            let strSql = `UPDATE [Mobile Master KPIs Header] set [Blocked]=1,[Status]=104,[Last Date Modified]='${n}',[Last User Modified]=N'${UserID}' WHERE [RowID] = ${TBKPIs.RowID} AND [No_] = N'${TBKPIs.No}';
                UPDATE [Mobile Master KPIs Line] set [Blocked]=1,[Status]=104,[Last Date Modified]='${n}',[Last User Modified]=N'${UserID}' WHERE [Document No_]=N'${TBKPIs.No}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearGifGroup();
                setNotic({
                    result: "success",
                    message: `Bạn đã hủy ${TBKPIs.No.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    const LoadData = async () => {
        setTBKPIs(itemSelect);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700" 
                   title={<IoIosTrash size={18} color="#fff"  title="Xóa  chỉ tiêu KPIs" />}
                    opens="delete-row"
                />
                <Modal.Body
                    name="delete-row"
                    title="Xóa chỉ tiêu KPIs"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa {itemSelect.No} không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MMKPIsHeaderDelete;
