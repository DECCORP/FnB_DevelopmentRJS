
import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
function TRDSalesLineDiscountDelete({
  GetListItem,
  Page,
  // listDef,
  docNo,
  // block,
  itemSelect,
  //ResetValueColumn 
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    // UserID: userID,
    // ResponsibilityCenter: resOrder,
    // SourceCode: srcOrder,
  } = location.state.params.tb[0];
  const tb = "Sales Line Discount";
  const handleSubmit = async () => {
    setLoading(true);
    let sql = await AccessData.GetListColumnTableDatabaseDelete(idsql, pwsql, tb,
      " [RowID]="+AccessData.IsDBNULL(itemSelect.RowID, 0));
    let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
    if (pC.value[0].toString() === "success") {
      //ResetValueColumn();
      await GetListItem(Page, docNo);
      setNotic({
        result: "success",
        message: `Thành công!!!`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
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
            Bạn chắc chắn muốn xóa dữ liệu đang chọn không???
          </p>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default TRDSalesLineDiscountDelete;
