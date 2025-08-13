// import Label from "../../../../Common/Label";
//import AccessData from '../../AccessData/AccessData';
import { useState} from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { IoIosTrash } from "react-icons/io";
import { useAppContext } from "../../../../../Context/AppProvider";
function BankAccountPostingGroupDeleteRow({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { setNotic } = useAppContext();
  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = "";
    strSql = "DELETE FROM [Bank Account Posting Group] ";
    strSql +=
      " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa ${itemSelect.Code} - ${itemSelect.Description} thành công!!!`,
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
            Bạn chắc chắn muốn xóa dữ liệu {itemSelect.Code} - {itemSelect.Description}{" "}
            không???
          </p>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default BankAccountPostingGroupDeleteRow;
