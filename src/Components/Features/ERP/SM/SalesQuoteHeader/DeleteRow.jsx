import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";


function DeleteRow({ itemSelect, GetListDef, ResetValueColumn, PageF,setTabview }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let tb = `[Sales Quote Header]`;
    let strSql = `DELETE FROM [${tb}] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xóa thông tin  ${itemSelect.No} thành công`,
        });
        setTabview("g");
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xóa ${pC.value[0]}`,
        });
      }
      //setLoading(false);

    // }
    // else {
    //   setNotic({
    //     result: "error",
    //     message: `Phiếu ${itemSelect.No} đang có dữ liệu liên quan, vui lòng xóa dữ liệu liên quan trước khi xóa dữ liệu này!!!`,
    //   });
    //   setLoading(false);
    //   return { status: "success" };
    // }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-report"
        />
        <Modal.Body
          name="delete-report"
          title="Xóa thông tin đơn báo giá"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default DeleteRow;
