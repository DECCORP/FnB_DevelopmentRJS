import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { strSQLCheckDMeetingVotingDetail } from "../../../SQLQueries/DMeetingVotingDetailQueries";
function DeleteDMeetingVote({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  PageF,
  setNotic,
  
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let checkValueEntry = await AccessData.GetDataTable(
      idsql,
      pwsql,
      strSQLCheckDMeetingVotingDetail(itemSelect.DocumentNo,itemSelect.Code)
    );
    //console.log(checkValueEntry.value[0].length);
    if (checkValueEntry.value[0].length > 0) {
      result = "error";
      message += `Cuộc biểu quyết ${itemSelect.Code} đã có người bình chọn nên không thể xóa!!!.\r\n`;
    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      //setIsLoading(false);
      return { status: "success" };
    }
    else{
      let strSql = `DELETE FROM [DMeetingVoteOption] where [Code]='${itemSelect.Code}'
      DELETE FROM [DMeetingVote] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xóa mã cuộc họp ${itemSelect.DocumentNo}, mã biểu quyết ${itemSelect.Code}`,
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
          title={<IoIosTrash size={18} color="#fff" title="Xóa cuộc biểu quyết" />}
          opens="delete-sales-order-header"
        />
        <Modal.Body
          name="delete-sales-order-header"
          title="Xóa cuộc biểu quyết"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa mã cuộc họp {itemSelect.DocumentNo}, mã biểu quyết {itemSelect.Code} này không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default DeleteDMeetingVote;
