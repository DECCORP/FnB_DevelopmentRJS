import Label from "../../../../Common/Label";
//import AccessData from '../../AccessData/AccessData';
import { useState, useEffect } from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { IoIosTrash } from "react-icons/io";
import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";
import isValueExistsInTablesMultiColumn from "../../../../../SQLQueries/ERP/Common/isValueExistsInTablesMultiColumn";
import { GiConsoleController } from "react-icons/gi";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function SalesReceiptLineDeleteRow({
  itemSelect,
  GetListItem,
  ResetValueColumn,
  PageF,
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
  } = location.state.params.tb[0];
  const handleSubmit = async () => {
    setLoading(true);
    const result = await isValueExistsInTablesMultiColumn({
      id: idsql,
      pw: pwsql,
      tables: ["Document Dimension"],
      column: ["Document No_","Line No_"],
      value: [itemSelect.DocumentNo,itemSelect.LineNo],
    });
    if (result === "FALSE") {
      let strSql = "";
      strSql = "DELETE FROM [Sales Receipt Line] ";
      strSql +=
        " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(PageF, itemSelect.DocumentNo);
        // setNotic({
        //   result: "success",
        //   message: `Bạn đã xóa dữ liệu thành công!!!`,
        // });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xóa ${pC.value[0]}`,
        });
      }
    } else {
      setNotic({
        result: "error",
        message: `Dữ liệu đã có quan hệ, vui lòng xóa dữ liệu liên quan trước khi xóa dữ liệu này!!!`,
      });
      setLoading(false);
      return { status: "success" };
    }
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
            Bạn chắc chắn muốn xóa dữ liệu đang chọn không???
          </p>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SalesReceiptLineDeleteRow;
