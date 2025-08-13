import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { useLocation } from "react-router-dom";
import moment from "moment";

function DeleteBhCustomer({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
  setNotic,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];
  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = "";
    strSql = "UPDATE [Customer] set [Blocked]=1, [Status]=104,[Last User Modified]=N'"+userID+"',[Last Date Modified]='"+moment(new Date).format("yyyy-MM-DD HH:mm:ss")+"'";
    strSql +=
      " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa ${itemSelect.No} - ${itemSelect.Name}`,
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
          opens="delete-bh-customer"
        />
        <Modal.Body
          name="delete-bh-customer"
          title="Xóa dữ liệu"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
          //   handleClear={handleClearCustomer}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa dữ liệu {itemSelect.No} - {itemSelect.Name}{" "}
            không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default DeleteBhCustomer;
