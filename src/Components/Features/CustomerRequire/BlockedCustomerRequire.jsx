import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import moment from "moment";
import AccessData from "../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import { IoIosTrash, IoMdImages } from "react-icons/io";

function BlockedCustomerRequire({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const [customer, setCustomer] = useState(itemSelect);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  useEffect(() => {
    setCustomer(itemSelect);
  }, [itemSelect?.RowID]);




  const handleSubmit = async () => {
    setLoading(true);
    let result = "";
    let message = "";

    if(!itemSelect || customer.RowID < 1){
      result = "error";
      message = "Bạn chưa chọn dữ liệu khách hàng để cập nhật";
    }
    if (result!=="") {
      setLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    }
    else {
      let strSql = "UPDATE [Mobile Customer Update] set [Blocked]=1,[Last User Modified] = N'" + userID + "',[Last Date Modified] = N'" + moment(new Date()).format("yyyy-MM-DD") + "' WHERE [RowID] = " + customer.RowID + ";";

      let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã hủy cập nhật dữ liệu ${customer.No} - ${customer.Name} thành công!!!`,
        });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể hủy cập nhật dữ liệu??? ${pC.value[0]}`,
        });
        setLoading(false);
      }  
    }
    setLoading(false); 
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700"
          title={<IoIosTrash size={18} color="#fff" title="Hủy cập nhật dữ liệu" />}
          opens="delete-row"
        />
        <Modal.Body
          name="delete-row"
          title="Hủy cập nhật dữ liệu"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <p className="leading-relaxed text-wrap">
            Bạn chắc chắn muốn hủy cập nhật dữ liệu {itemSelect.No}{" "}không???
          </p>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default BlockedCustomerRequire;
