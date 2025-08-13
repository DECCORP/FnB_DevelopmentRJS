import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import { InputContainer } from "../../../../Container";
import { Input, Label, Loading, Modal } from "../../../../Common";
import AccessData from "../../../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

function HRPositionUpdate({
  idsql,
  pwsql,
  initHRPosition,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbHRPosition, setTBHRPosition] = useState(initHRPosition);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBHRPosition(initHRPosition);
  }, [initHRPosition?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBHRPosition((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClearHRPosition = () => {
    setTBHRPosition(initHRPosition);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = '';
    if (tbHRPosition.Code.length < 1 || tbHRPosition.RowID < 1) {
      result = "Error";
      message += "Bạn chưa dữ liệu để chỉnh sửa!!!.\r\n";
    } 
    else if (tbHRPosition.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên!!!.\r\n";
    }
    else if (tbHRPosition.Level < 0) {
      result = "Error";
      message += "Bạn chưa nhập Level!!!.\r\n";
    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [HR Position] set 
            [Code] = N'${AccessData.IsDBNULL(tbHRPosition.Code, "")}'
            ,[Name] = N'${AccessData.IsDBNULL(tbHRPosition.Name, "")}'
            ,[Level] = ${AccessData.IsDBNULL(tbHRPosition.Level, 0)}
            WHERE [RowID] = ${tbHRPosition.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        // setNotic({
        //   result: "success",
        //   message: `Bạn đã cập nhật ${tbHRPosition.Description} thành công!!!`,
        // });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-row"
        />
        <Modal.Body
          name="edit-row"
          title={"Chỉnh sửa #" +tbHRPosition.Code}
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearHRPosition}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbHRPosition.Code}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbHRPosition.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Level:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="Level"
                  name="Level"
                  value={tbHRPosition.Level}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {/* {notic?.result ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">
              <Notic
                type={0}
                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                content={notic.message}
                typeW={notic.result === "success" ? "s" : "e"}
                clear={() => setNotic(null)}
              />
            </div>
          </div>
          <div className="opacity-70 fixed inset-0 z-40"></div>
        </>
      ) : null} */}
    </>
  );
}

export default HRPositionUpdate;
