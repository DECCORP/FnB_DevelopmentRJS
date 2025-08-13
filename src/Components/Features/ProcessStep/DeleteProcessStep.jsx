import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { strSQLDMeetingVotingDetail } from "../../../SQLQueries/DMeetingVotingDetailQueries";
function DeleteProcessStep({
  itemSelect,
  idsql,
  pwsql,
  GetListItem,
  ResetValueColumn,
  Page,
  mainNo,
  mainVersion,
  setNotic,
  UserID
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    // let checkValueEntry = await AccessData.GetDataTable(
    //   idsql,
    //   pwsql,
    //   strSQLDMeetingVotingDetail(UserID,mainNo,mainCode,itemSelect.OptionCode)
    // );
    // console.log(checkValueEntry.value[0].length);
    // if (checkValueEntry.value[0].length > 0) {
    //   result = "error";
    //   message += `Phương án biểu quyết ${itemSelect.OptionCode} đã có người bình chọn nên không thể xóa!!!.\r\n`;
      

    // }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      //setIsLoading(false);
      return { status: "success" };
    } else {

      let tb = `[ProcessStep]`;
      let strSql = `DELETE FROM [${tb}] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page, mainNo, mainVersion);
        setNotic({
          result: "success",
          message: `Bạn đã xóa thành công bước ${itemSelect.OrderNumber}!!!`,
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
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-sales-order-line"
        />
        <Modal.Body
          name="delete-sales-order-line"
          title="Xóa bước quy trình"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa bước {itemSelect.OrderNumber} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default DeleteProcessStep;
