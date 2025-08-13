import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { IoIosTrash } from "react-icons/io";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import moment from "moment";

function ItemAllocationJournalDelete({
  itemSelect,
  GetListDef,
  RollBackMainPage,
  PageF
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];
  const handleSubmit = async () => {
    setLoading(true);   
      let strSql = `UPDATE [Item Allocation Journal] set [Status]=104,[Login ID]=N'${userID}',[Last Date Modified]='${moment(new Date()).format('YYYY-MM-DD HH:mm:ss')}' WHERE [Document No_]=N'${AccessData.IsDBNULL(itemSelect.DocumentNo,'')}' AND [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};
        UPDATE [Gen_ Journal Line] set [Status]=104 WHERE [Document No_]=N'${AccessData.IsDBNULL(itemSelect.DocumentNo,'')}';`;
     let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        await RollBackMainPage();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã hủy thành công!!!`,
        });
        setLoading(false);
        return { status: "success" };
  
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể hủy ${pC.value[0]}`,
        });
      }
    
      setLoading(false);   

  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Hủy phiếu phân bổ chi phí" />}
          opens="delete-row"
        />
        <Modal.Body
          name="delete-row"
          title="Hủy phiếu phân bổ chi phí"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <p className="leading-relaxed text-wrap">
            Bạn chắc chắn muốn hủy phiếu {itemSelect.DocumentNo} không???
          </p>
        </Modal.Body>
      </Modal>
     
    </>
  );
}

export default ItemAllocationJournalDelete;
