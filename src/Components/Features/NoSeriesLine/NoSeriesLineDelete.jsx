import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function NoSeriesLineDelete({
    itemSelect,
    GetListDef,
    ResetValueColumn,
    PageF,
}) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const {
        id: idsql,
        pw: pwsql
    } = location.state.params.tb[0];

    const handleSubmit = async () => {
        setLoading(true);
        let strSql = `DELETE FROM [No_ Series Line] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)}`;
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            await GetListDef(PageF,AccessData.IsDBNULL(itemSelect.SeriesCode,""));
            await ResetValueColumn();
            // setNotic({
            //     result: "success",
            //     message: `Bạn đã xóa ${itemSelect.Code} thành công!!!`,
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
                   title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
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
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa dữ liệu {itemSelect.Code}{" "}
                        không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default NoSeriesLineDelete;
