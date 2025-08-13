import InputContainer from "../../Container/InputContainer";
import {IoIosTrash} from "react-icons/io";
import Label from "../../Common/Label";
// import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
// import Input from "../../Common/Input";
import AccessData from "../../../AccessData/AccessData";
// import RowInput from "../../Views/RowInput/RowInput";

// import Checkbox from "../../../../Common/Checkbox";  
import {useAppContext}  from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
// import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";
// import { Body, Cell, Header, HeaderCell, HeaderRow, Row, Table } from "../../../../Common/Table";

function ItemUOMDelete({ GetListItem, Page, listDef, parentRow,itemSelect }) {

    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();

    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        //Location: locaOrder,

    } = location.state.params.tb[0];

    const [ItemUOM, setItemUOM] = useState(itemSelect);
    
    const handleClear = () => {
        setItemUOM(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        if (ItemUOM.Code.length < 1 || ItemUOM.RowID < 1) {
            setNotic({
                result: "error",
                message: "Đơn vị tính không được bỏ trống!\r\n",
            });
            setLoading(false);
            return;
        } else if (parseFloat(ItemUOM.QtyperUnitofMeasure) ===1) {
            if (listDef && listDef.length > 0) {
                const newData = listDef.filter((item) => {
                    return ItemUOM.RowID !== item.RowID && item.QtyperUnitofMeasure === 1;
                });
                if (!newData || newData.length < 1) {
                    setNotic({
                        result: "error",
                        message: "Lỗi bạn không thể xóa đơn vị tính cơ bản với quy đổi bằng 1\r\n",
                    });
                    setLoading(false);
                    return;
                } else {
                    const newData2 = listDef.filter((item) => {
                        return ItemUOM.RowID !== item.RowID;
                    });
                    if (!newData2 || newData2.length < 1) {
                        setNotic({
                            result: "error",
                            message: "Lỗi không thể để trống quy cách đơn vị tính, bắt buộc phải khai báo\r\n",
                        });
                        setLoading(false);
                        return;
                    }
                }
            }
        } 
        let strSQL = await AccessData.GetListColumnTableDatabaseDelete(idsql, pwsql, "Item Unit of Measure", `[RowID] = ${ItemUOM.RowID}`);
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
        if (pC.value[0].toString() === "success") {
            await GetListItem(Page, parentRow.No);
            setNotic({
                result: "success",
                message: `Xóa ${ItemUOM.Description !== "" ? ItemUOM.Description : ItemUOM.Code} thành công\r\n`,
            });
            handleClear();
            setLoading(false);
            return { status: "success" };
        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xóa??? ${pC.value[0].toString()}`,
            });
            setLoading(false);
        } 
    };


    useEffect(() => {
        setItemUOM({
            ...itemSelect,
        });
    }, [itemSelect?.RowID]);
    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700" 
                   title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
                    opens="delete-row"
                ></Modal.Open>
                <Modal.Body
                    name="delete-row"
                    title="Xóa dữ liệu"
                    //closeBtn
                    titleBtn="Xóa"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                >
                    <span className="leading-relaxed">
                        Bạn chắc chắn muốn xóa {ItemUOM.Description!==""?ItemUOM.Description:ItemUOM.Code}???
                    </span>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default ItemUOMDelete;
