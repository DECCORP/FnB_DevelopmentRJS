import { useState } from "react";
import { InputContainer } from "../../../../Container";
import { Input, Label, Loading, Modal,Notic } from "../../../../Common";
import AccessData from "../../../../../AccessData/AccessData";
import { FaPlus } from "react-icons/fa";

function HRPositionAdd({
  idsql,
  pwsql,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const initHRPosition = {
    Code: '',
    Name: '',
    RowID: 0,
    Level: 0
  }
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBHRPosition((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const [tbHRPosition, setTBHRPosition] = useState([]);
  const handleClearHRPosition = () => {
    setTBHRPosition(initHRPosition);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''

    if (tbHRPosition.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập Mã!!!.\r\n";

    }
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test(tbHRPosition.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else if (tbHRPosition.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên!!!.\r\n";
    }
    else if (tbHRPosition.Level < 0) {
      result = "Error";
      message += "Bạn chưa nhập Level!!!.\r\n";
    }
    else {
      let CheckResult = listDef.filter((item) => {
        return item.Code === tbHRPosition.Code;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbHRPosition.Code + " đã tồn tại!!!.\r\n ";
      }
    }

    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    else {
      let strcolin = "[Code],[Name],[Level]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "HR Position",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Code0_', AccessData.IsDBNULL(tbHRPosition.Code, ''));
        strSql = strSql.replaceAll('_0Name0_', AccessData.IsDBNULL(tbHRPosition.Name, ''));
        strSql = strSql.replaceAll('_0Level0_', AccessData.IsDBNULL(tbHRPosition.Level, 0));
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          handleClearHRPosition();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbHRPosition.Code.toString()} thành công!!!`,
          });
          setIsLoading(false);
          //return { status: "success" };
        } else {
          setNotic({
            result: "success",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClearHRPosition}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbHRPosition.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" required/>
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
                <Label name="Level:" required/>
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
      {notic?.result ? (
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
      ) : null}
    </>
  );
}

export default HRPositionAdd;
