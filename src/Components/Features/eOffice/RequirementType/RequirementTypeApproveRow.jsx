//import { IoIosTrash } from "react-icons/io";
import Modal from "../../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../../AccessData/AccessData";
import Loading from "../../../Common/Loading";
import { GiConfirmed } from "react-icons/gi";

function RequirementTypeApproveRow({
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
    // if (!itemSelect.StructureCode) {
    //   result = "error";
    //   message += `Phòng họp chưa chọn sơ đồ cấu trúc chỗ ngồi nên không thể xác nhận!!!\r\n`;
    // }
    // if (parseInt(itemSelect.Blocked) === 1) {
    //   result = "error";
    //   message += `Phòng họp đã khóa nên không thể xác nhận!!!\r\n`;
    // }
    if (result) {
      setNotic({
        result: result,
        message: message,
      });
      setIsLoading(false);
      return;
    } else {
      let strSql = "";
      strSql = "Update [RequirementType] set [Actived]=1";
      strSql +=
        " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
      strSql +=";Update [RequirementType] set [Actived]=0 where [No]='"+itemSelect.No+"' and RowID!="+itemSelect.RowID+""
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xác nhận mã loại yêu cầu ${itemSelect.No} phiên bản ${itemSelect.Version} thành công!!!`,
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
          className="divbutonH bg-btnApproved"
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
            Bạn chắc chắn muốn xác nhận mã loại yêu cầu {itemSelect.No}-
            {itemSelect.Version} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default RequirementTypeApproveRow;
