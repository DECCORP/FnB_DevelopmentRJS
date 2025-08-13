import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
//import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function ClassesAddNewRow({
  idsql,
  pwsql,
  initClasses,
 // ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbClasses, setTBClasses] = useState(initClasses);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBClasses((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClearClasses = () => {
    setTBClasses(initClasses);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    
    if (tbClasses.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập Mã!!!.\r\n";

    }
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test(tbClasses.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else {
      let CheckResult = listDef.filter((item) => {
        return item.Code === tbClasses.Code;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbClasses.Code + " đã tồn tại!!!.\r\n ";
      }
    }

    if (tbClasses.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên!!!.\r\n";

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
      let strcolin = "[Code],[Description],[Class Code],[Name],[Source Code]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Classes",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Code0_', AccessData.IsDBNULL(tbClasses.Code, ''));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbClasses.Description, ''));
        strSql = strSql.replaceAll('_0Class Code0_', AccessData.IsDBNULL(tbClasses.ClassCode, ''));
        strSql = strSql.replaceAll('_0Name0_', AccessData.IsDBNULL(tbClasses.Name, ''));
        strSql = strSql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(tbClasses.SourceCode, ''));
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBClasses(initClasses)
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbClasses.Name.toString()} thành công!!!`,
          });
          setIsLoading(false);
          return { status: "success" };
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
          handleClear={handleClearClasses}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Code"
                  name="Code"
                  value={tbClasses.Code}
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
                  //type="number"
                  id="Name"
                  name="Name"
                  value={tbClasses.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn Giải:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Description"
                  name="Description"
                  value={tbClasses.Description}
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

export default ClassesAddNewRow;
