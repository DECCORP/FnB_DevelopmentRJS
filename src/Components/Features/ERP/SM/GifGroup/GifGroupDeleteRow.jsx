import { IoIosTrash } from "react-icons/io";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";

function GifGroupDeleteRow({
    itemSelect,
    ReloadDataSelected,
    listDef,
    GetListDef,
    PageF,
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];

    const [tbGifGroup, setTBGifGroup] = useState(itemSelect);

    const handleClearGifGroup = () => {
        setTBGifGroup(itemSelect);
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
            let code = tbGifGroup.Code;
            let strSql = `UPDATE [Gif Group] set [Blocked]=1 WHERE [RowID] = ${tbGifGroup.RowID} AND [Code] = N'${tbGifGroup.Code}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearGifGroup();
                setNotic({
                    result: "success",
                    message: `Bạn đã cập nhật ${tbGifGroup.Code.toString()} thành công!!!`,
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
        setTBGifGroup(itemSelect);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700" 
                   title={<IoIosTrash size={18} color="#fff"  title="Xóa nhóm quà tặng" />}
                    opens="delete-row"
                />
                <Modal.Body
                    name="delete-row"
                    title="Xóa nhóm quà tặng"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa {itemSelect.Code}{" "} {itemSelect.Description}{" "} không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default GifGroupDeleteRow;
