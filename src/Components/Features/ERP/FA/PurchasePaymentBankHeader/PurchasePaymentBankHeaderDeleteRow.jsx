//import AccessData from '../../AccessData/AccessData';
import { useState } from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { IoIosTrash } from "react-icons/io";
// import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";
function PurchasePaymentBankHeaderDeleteRow({
  itemSelect,
  idsql,
  pwsql,
  userID,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  ReloadDataSelected

}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    // const result = await isValueExistsInTables({id:idsql,pw:pwsql,tables:['Purchase Payment Line'],column:'Document No_',value:itemSelect.No})
    // if(result==='FALSE'){
      // let strSql = "";
      // strSql = "DELETE FROM [Purchase Payment Header] ";
      // strSql +=
      //   " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
      let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Purchase Payment Header", "[Status]=104,[Login ID]=N'" + userID + "' ", " [RowID]=" + itemSelect.RowID + " AND [No_]=N'" + itemSelect.No + "'");
      sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Purchase Payment Line", "[Status]=104", "[Document No_]=N'" + itemSelect.No + "'");
      sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Document Dimension", "[Status]=104", "[Document No_]=N'" + itemSelect.No + "'");
      
      let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xóa phiếu ${itemSelect.No} thành công!!!`,
        });
        await ReloadDataSelected(itemSelect.No);
        setIsLoading(false);
        return { status: "success" };
  
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xóa ${pC.value[0]}`,
        });
      }
    // }
    // else{
    //   setNotic({
    //     result: "error",
    //     message: `Phiếu ${itemSelect.No} đang có dữ liệu liên quan, vui lòng xóa dữ liệu liên quan trước khi xóa dữ liệu này!!!`,
    //   });
    //   setIsLoading(false);
    //   return { status: "success" };
    // } 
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

export default PurchasePaymentBankHeaderDeleteRow;
