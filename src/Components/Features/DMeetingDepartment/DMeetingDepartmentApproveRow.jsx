//import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { GiConfirmed } from "react-icons/gi";

function DMeetingDepartmentApproveRow({
  itemSelect,
  idsql,  
  pwsql,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let result = "";
    let message = "";
    if (!itemSelect.StructureCode) {
      result = "error";
      message += `Phòng họp chưa chọn sơ đồ cấu trúc chỗ ngồi nên không thể xác nhận!!!\r\n`;
    }
    if (parseInt(itemSelect.Blocked) === 1) {
      result = "error";
      message += `Phòng họp đã khóa nên không thể xác nhận!!!\r\n`;
    }
    if (result) {
      setNotic({
        result: result,
        message: message,
      });
      setIsLoading(false);
      return;
    } else {
      let strSql = "";
      strSql = "Update [DMeetingDepartment] set [Actived]=1";
      strSql +=
        " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xác nhận mã phòng ${itemSelect.Code} thành công!!!`,
        });
        setIsLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xác nhận ${pC.value[0]}`,
        });
      }
    }

    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={
            <GiConfirmed
              size={16}
              color="#fff"
              title="Xác nhận dữ liệu đưa vào sử dụng"
            />
          }
          opens="delete-row"
        />
        <Modal.Body
          name="delete-row"
          title="Xác nhận dữ liệu"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
          //   handleClear={handleClearCustomer}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xác nhận mã phòng {itemSelect.Code}-
            {itemSelect.Name} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default DMeetingDepartmentApproveRow;
