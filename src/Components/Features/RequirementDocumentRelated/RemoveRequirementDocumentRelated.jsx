import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import { Modal } from "../../Common";
import { AiOutlineMinus } from "react-icons/ai";
import RequirementDocumentService from "../../../Services/RequirementDocument.service";
import AccessData from "../../../AccessData/AccessData";

function RemoveRequirementDocumentRelated({
  requirementDocument,
  relatedList, //current list of requirement
  setRelatedList,
  itemRemove,
}) {
  const { setLoading, setNotic } = useAppContext();
  const { id, pw, UserID } = useLocation().state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);

    const newRelatedList = relatedList.filter(
      (item) => item.No !== itemRemove.No
    );

    const strSql = RequirementDocumentService.getSQLUpdate({
      userID: UserID,
      report: {
        ...requirementDocument,
        RelatedRequirementDocuments: newRelatedList
          .map((item) => item.No)
          .join(";"),
      },
    });

    // Set Database
    let pC = await AccessData.SetDatabase(id, pw, strSql);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã xóa phiếu yêu cầu ${itemRemove.No} khỏi danh sách`,
      });
      setRelatedList(newRelatedList);
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa! ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };

  return (
    <Modal>
      <Modal.Open
        className="hover:bg-stone-300 hover:text-[#fff] rounded-2xl"
        title={<AiOutlineMinus />}
        opens="remove-requirement-document-related"
      ></Modal.Open>
      <Modal.Body
        name="remove-requirement-document-related"
        title="Xóa phiếu yêu cầu liên quan"
        typeWModal="w"
        closeBtn="d"
        titleBtn="Yes"
        typeBtn="warning"
        handleSubmit={handleSubmit}
      >
        <span className="leading-relaxed">
          Bạn chắc chắn muốn xóa phiếu yêu cầu {itemRemove.No} khỏi danh sách
          không???
        </span>
      </Modal.Body>
    </Modal>
  );
}

export default RemoveRequirementDocumentRelated;
