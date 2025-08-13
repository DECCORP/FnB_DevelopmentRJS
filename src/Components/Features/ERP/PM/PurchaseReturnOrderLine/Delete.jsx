import { IoIosTrash } from "react-icons/io";
import { Modal } from "../../../../Common";
import AccessData from "../../../../../AccessData/AccessData";
import Loading from "../../../../Common/Loading";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function ReturnDetailDelete({
    itemSelect,
    GetListDef,
    ResetValueColumn,
    PageF,
    docNo
}) {

    const { setLoading, setNotic } = useAppContext();
    const { id, pw } = useLocation().state.params.tb[0];
    const handleSubmit = async () => {
        setLoading(true);
        let strSql = `DELETE FROM [Purchase Return Order Line] 
            WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
        let pC = await AccessData.SetDatabase(id, pw, strSql);
        if (pC.value[0].toString() === "success") {
            ResetValueColumn();
            await GetListDef(PageF, itemSelect.DocumentNo);
            // setNotic({
            //     result: "success",
            //     message: `Bạn đã xóa ${itemSelect.No.toString()} thành công!!!`,
            // });
            setLoading(false);
            return { status: "success" };

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xóa ${pC.value[0]}`,
            });
        }
        setLoading(false);
    };
    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700"
                    title={<IoIosTrash size={18} color="#fff" title="Xóa dữ liệu" />}
                    opens="delete-row"
                />
                <Modal.Body
                    name="delete-row"
                    title="Xóa dữ liệu"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                //   handleClear={handleClearCustomer}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa {itemSelect.No}{" "}
                        không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default ReturnDetailDelete;
