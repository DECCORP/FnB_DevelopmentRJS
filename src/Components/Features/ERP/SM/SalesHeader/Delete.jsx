import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
// import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";


function Delete({ itemSelect, GetListDef, ResetValueColumn,setItemSelect, PageF}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,userID:userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
     let code = "";
    let ms = "";
    let h = await AccessData.APIDeleteSalesInvoice(idsql, pwsql,itemSelect.No,userID );
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }
    if (code === 100 || code === 200) {
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa hóa đơn ${itemSelect.No} thành công`,
      });
      ResetValueColumn("g");
      setItemSelect([]);
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
    }
    setLoading(false); 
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
          title="Xóa thông tin đơn bán buôn (HO)"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa hóa đơn {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default Delete;
