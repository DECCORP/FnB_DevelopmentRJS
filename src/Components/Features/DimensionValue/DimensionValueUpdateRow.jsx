import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { strSQLDimensionValueType,strSQLTotalling } from "../../../SQLQueries/DimensionValueQueries";

import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

function DimensionValueUpdateRow({
  idsql,
  pwsql,
  initDimension,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbDimension, setTBDimension] = useState(initDimension);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBDimension(initDimension);
  }, [initDimension?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "DimensionCode") {
      setTBDimension((prev) => ({
        ...prev,
        [name]: value,
        ["Totaling"]:""
      }));
    } else {
      setTBDimension((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSelect = (name, value) => {
    setTBDimension((pre) => ({
      ...pre,
      [name]: value.toString().replace(/,/g, "|"),
    }));
  };

  const handleCheckbox = (name) => {
    setTBDimension((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBDimension(initDimension);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    // if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
    //   result = "Error";
    //   message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    // }
    if (tbDimension.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã!!!.\r\n";
    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      let strSql = `UPDATE [Dimension Value] set 
      [Code] = N'${AccessData.IsDBNULL(tbDimension.Code, "")}',
      [Name] = N'${AccessData.IsDBNULL(tbDimension.Name, "")}',
      [Dimension Value Type] = ${AccessData.IsDBNULL(tbDimension.DimensionValueType, 0)},
      [Totaling] = N'${AccessData.IsDBNULL(tbDimension.Totaling.replace(/,/g, "|"),"")}',
      [Blocked] = ${AccessData.IsDBNULL(tbDimension.Blocked, 0)},
      [Indentation] = ${AccessData.IsDBNULL(tbDimension.Indentation, 0)},
      [Dimension Code] = N'${AccessData.IsDBNULL(tbDimension.DimensionCode, "")}'
      WHERE [RowID] = ${tbDimension.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbDimension.Code} thành công!!!`,
        });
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
          //   handleData={() => {
          //     setCustomer(itemSelect);
          //   }}
        />
        <Modal.Body
          name="edit-row"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDimension.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDimension.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Giá Trị Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDimension.DimensionValueType}
                  name="DimensionValueType"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDimensionValueType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DimensionCode"
                  name="DimensionCode"
                  value={tbDimension.DimensionCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  //defaultValue={tbDimension.Totaling?tbDimension.Totaling.toString.split("|"):[]}
                  value={tbDimension.Totaling?tbDimension.Totaling.split("|"):[]}
                  name="Totaling"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={tbDimension.DimensionCode}
                  strSQL={strSQLTotalling(tbDimension.DimensionCode)}
                  mode="multiple"
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bị Khóa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDimension.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Căn Lề:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Indentation"
                  name="Indentation"
                  value={tbDimension.Indentation}
                  onChange={handleChange}
                  type="number"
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

export default DimensionValueUpdateRow;
