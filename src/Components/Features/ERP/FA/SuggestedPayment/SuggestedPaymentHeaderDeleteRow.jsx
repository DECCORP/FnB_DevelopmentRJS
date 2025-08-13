//import AccessData from '../../AccessData/AccessData';
import { useState } from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { IoIosTrash } from "react-icons/io";
function SuggestedPaymentHeaderDeleteRow({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  userID,
  RollBackMainPage,
  setNotic,
  PageF,
  ReloadDataSelected,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
      let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Suggested Payment Header", "[Status]=104,[Login ID]=N'" + userID + "' ", " [RowID]=" + itemSelect.RowID + " AND [No_]=N'" + itemSelect.No + "'");
      sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Suggested Payment Line", "[Status]=104", "[Document No_]=N'" + itemSelect.No + "'");
     let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
      if (pC.value[0].toString() === "success") {
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã hủy phiếu ${itemSelect.No} thành công!!!`,
        });        
        await ReloadDataSelected(itemSelect.No);
        RollBackMainPage();
        setIsLoading(false);
        return { status: "success" };
  
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể hủy ${pC.value[0]}`,
        });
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
            Bạn chắc chắn muốn xóa phiếu {itemSelect.No}{" "}
            không???
          </p>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default SuggestedPaymentHeaderDeleteRow;
