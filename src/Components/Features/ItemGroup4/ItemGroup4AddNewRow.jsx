import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import { FaPlus } from "react-icons/fa";

function ItemGroup4AddNewRow({
  idsql,
  pwsql,
  initItemGroup4,
 // ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbItemGroup4, setTBItemGroup4] = useState(initItemGroup4);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBItemGroup4((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClearItemGroup4 = () => {
    setTBItemGroup4(initItemGroup4);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''

    if (tbItemGroup4.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập Mã!!!.\r\n";

    }
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test(tbItemGroup4.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else {
      let CheckResult = listDef.filter((item) => {
        return item.Code === tbItemGroup4.Code;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbItemGroup4.Code + " đã tồn tại!!!.\r\n ";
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
      let strcolin = "[Code],[Description]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Item Group 4",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Code0_', AccessData.IsDBNULL(tbItemGroup4.Code, ''));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbItemGroup4.Description, ''));
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBItemGroup4(initItemGroup4)
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbItemGroup4.Description.toString()} thành công!!!`,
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
          handleClear={handleClearItemGroup4}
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
                  value={tbItemGroup4.Code}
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
                  value={tbItemGroup4.Description}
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

export default ItemGroup4AddNewRow;
