import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";

function PharmacyTypeDeleteRow({
    itemSelect,
    idsql,
    pwsql,
    GetListDef,
    ResetValueColumn,
    setNotic,
    PageF,
    nameOfTable
}) {
    const [isLoading, setIsLoading] = useState(false);
    const handleSubmit = async () => {
        setIsLoading(true);
        let strSql = "";
        strSql = "DELETE FROM [" + nameOfTable + "] ";
        strSql +=
            " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            ResetValueColumn();
            await GetListDef(PageF);
            setNotic({
                result: "success",
                message: `Bạn đã xóa ${itemSelect.Code.toString()} thành công!!!`,
            });
            setIsLoading(false);
            return { status: "success" };

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xóa ${pC.value[0]}`,
            });
        }
        setIsLoading(false);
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
                //   handleClear={handleClearCustomer}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa dữ liệu {itemSelect.Code}{" "}
                        không???
                    </p>
                </Modal.Body>
            </Modal>
            {isLoading && <Loading />}
            { }
        </>
    );
}

export default PharmacyTypeDeleteRow;
