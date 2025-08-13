import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { useLocation } from "react-router-dom";

function DMeetingDepartmentDeleteRow({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const params = useLocation().state.params;
  const { UserID } = params.tb[0];
  const handleSubmit = async () => {
    setIsLoading(true);
    // let result="";
    // let strSQL = `select [LocationCode] from [DMeeting] where [LocationCode]=N'${itemSelect.Code}'`;
    // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    // if (h.value[0].length>0) {
    //   let list = h.value[0];
    //   if (list.length > 0) {
    //     result = "error";
    //     setIsLoading(false);
    //     setNotic({
    //       result: result,
    //       message:
    //         "Phòng họp đã được sử dụng nên không thể xóa!!!",
    //     });
    //       return;

    //   }
    // }
    // if(!result){
      let strSql = "";
      //strSql = "DELETE FROM [DMeetingDepartment] ";
      strSql = "UPDATE [DMeetingDepartment] set [Blocked]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+UserID+"' ";
      strSql +=
        " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xóa ${itemSelect.Code} thành công!!!`,
        });
        setIsLoading(false);
        return { status: "success" };
  
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xóa ${pC.value[0]}`,
        });
      }
    //}
   
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
          title={<IoIosTrash size={18} color="#fff" title='Xóa dữ liệu' />}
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
          <span className="leading-relaxed">Bạn chắc chắn muốn xóa dữ liệu {itemSelect.Code}-{itemSelect.Name}{" "}không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default DMeetingDepartmentDeleteRow;
