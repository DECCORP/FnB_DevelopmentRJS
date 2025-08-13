import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { strSQLCheckInDMeetingVotingDetail } from "../../../SQLQueries/DMeetingVotingDetailQueries";
function DeleteDMeetingVoteOption({
  itemSelect,
  idsql,
  pwsql,
  GetListItem,
  ResetValueColumn,
  Page,
  mainNo,
  mainCode,
  setNotic,
  UserID,
  
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let checkValueEntry = await AccessData.GetDataTable(
      idsql,
      pwsql,
      strSQLCheckInDMeetingVotingDetail(mainNo,mainCode,itemSelect.OptionCode)
    );
    if (checkValueEntry.value[0].length > 0) {
      result = "error";
      message += `Phương án biểu quyết ${itemSelect.OptionCode} đã có người bình chọn nên không thể xóa!!!.\r\n`;
      

    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      //setIsLoading(false);
      return { status: "success" };
    } else {
      let strSql = `DELETE FROM [DMeetingVoteOption] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page, mainNo, mainCode);
        setNotic({
          result: "success",
          message: `Bạn đã xóa thành công phương án biểu quyết ${itemSelect.OptionCode}`,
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
          title={<IoIosTrash size={18} color="#fff" title="Xóa phương án biểu quyết" />}
          opens="delete-sales-order-line"
        />
        <Modal.Body
          name="delete-sales-order-line"
          title="Xóa phương án biểu quyết"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa phương án {itemSelect.OptionCode} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default DeleteDMeetingVoteOption;
