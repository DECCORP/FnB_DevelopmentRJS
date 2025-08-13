import { IoIosTrash } from "react-icons/io";
import Modal from "../../../Common/Modal";
import AccessData from "../../../../AccessData/AccessData";
import { useAppContext } from "../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function ShipmentRequirementLineDelete({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];
  let title=''
  if (itemSelect.RequirementTypeNo === "RMT00000001") {
    title = "cấp sở - Công văn đi khác";
  } else if (itemSelect.RequirementTypeNo === "RMT00000006") {
    title = "cấp Bộ - Ngang Bộ";
  }
  const handleSubmit = async () => {
    setLoading(true);
    
    let strSql = `DELETE FROM [RequirementDocument] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};
    DELETE FROM [ShipmentRequirementLine] where [No]=N'${itemSelect.No}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thông tin công văn đi ${title} ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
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
          title={`Xóa thông tin công văn đi ${title}`}
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          {/* <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin công văn đi {itemSelect.No} không???
          </span> */}
          <span className="leading-relaxed">
                Bạn chắc chắn muốn xóa thông tin công văn đi {title}{" "}
                {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default ShipmentRequirementLineDelete;
