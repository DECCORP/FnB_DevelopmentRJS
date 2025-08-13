import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function AllocationItemCharged2GL({ itemSelect, GetListDef, ReloadDataSelected, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
      let code = "";
      let ms = "";
      let pC = await AccessData.APIAllocationItemCharged2GL(idsql, pwsql,itemSelect.DocumentNo,userID);
      if (pC) {
        code = pC.code[0];
        ms = pC.message[0];
      }
      if (code === 100 || code === 200) {
        await ReloadDataSelected(itemSelect.DocumentNo);
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã phân bổ ${itemSelect.DocumentNo} thành công`,
        });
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
      <Button type={1} item={null} hide={false} title={"Phân bổ"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default AllocationItemCharged2GL;
