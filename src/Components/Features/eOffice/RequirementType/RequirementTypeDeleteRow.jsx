import { IoIosTrash } from "react-icons/io";
import Modal from "../../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../../AccessData/AccessData";
import Loading from "../../../Common/Loading";
import {strSQLCheckProcessStep} from "../../../../SQLQueries/RequirementTypeQueries";
function RequirementTypeDeleteRow({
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
    let message = "";
    let result = "";
    let checkValueEntry = await AccessData.GetDataTable(
      idsql,
      pwsql,
      strSQLCheckProcessStep(itemSelect.No,itemSelect.Version)
    );
    //console.log(checkValueEntry.value[0].length);
    if (checkValueEntry.value[0].length > 0) {
      result = "error";
      message += `Loại yêu cầu ${itemSelect.No} phiên bản ${itemSelect.Version} đã có bước quy trình nên không thể xóa!!!.\r\n`;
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
      let strSql = "";
      strSql = "DELETE FROM [RequirementType] ";
      strSql +=
        " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xóa mã ${itemSelect.No}-${itemSelect.Name} phiên bản ${itemSelect.Version} thành công!!!`,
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
          <span className="leading-relaxed">Bạn chắc chắn muốn xóa yêu cầu {itemSelect.No}-{itemSelect.Name}{" "}phiên bản {itemSelect.Version} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default RequirementTypeDeleteRow;
