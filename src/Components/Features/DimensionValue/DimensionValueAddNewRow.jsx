import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import SelectList from "../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import { strSQLDimensionValueType,strSQLTotalling } from "../../../SQLQueries/DimensionValueQueries";
import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import { FaPlus } from "react-icons/fa";

function DimensionValueAddNewRow({
  idsql,
  pwsql,
  initDimension,
  // ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbDimension, setTBDimension] = useState(initDimension);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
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
      [name]: value,
    }
  ));
  };
  // console.log( typeof tbCompany.CountryCode)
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
    // let CheckResult = listDef.filter((item) => {
    //   return item.ItemNo === tbSalary.ItemNo && moment(item.StartDate).format('yyyy/MM/DD') === moment(tbSalary.StartDate).format('yyyy/MM/DD');
    // });
    // if (CheckResult.length > 0) {
    //   result = "Error";
    //   message += "Mã " + tbSalary.ItemNo + ", " + moment(tbSalary.StartDate).format('MM/DD/yyyy') + " đã tồn tại!!!.\r\n ";
    // }
    // if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
    //   result = "Error";
    //   message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    // }
    if (tbDimension.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã!!!.\r\n";
    }

    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      // const no = await AccessData.GenerateOrderNo(
      //   idsql,
      //   pwsql,
      //   "Customer",
      //   "AND [Type] = 1"
      // );
      let strcolin =
        "[Code],[Name],[Dimension Value Type],[Totaling],[Blocked],[Indentation],[Dimension Code]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Dimension Value",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll(
          "_0Code0_",
          AccessData.IsDBNULL(tbDimension.Code, "")
        );
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbDimension.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0Dimension Value Type0_",
          AccessData.IsDBNULL(tbDimension.DimensionValueType, 0)
        );
        strSql = strSql.replaceAll(
          "_0Totaling0_",
          AccessData.IsDBNULL(tbDimension.Totaling.toString().replace(/,/g, "|"),"")
        );
        strSql = strSql.replaceAll(
          "_0Blocked0_",
          AccessData.IsDBNULL(tbDimension.Blocked, 0)
        );
        strSql = strSql.replaceAll(
          "_0Indentation0_",
          AccessData.IsDBNULL(tbDimension.Indentation, 0)
        );
        strSql = strSql.replaceAll(
          "_0Dimension Code0_",
          AccessData.IsDBNULL(tbDimension.DimensionCode, "")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBDimension(initDimension);
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbDimension.Code.toString()} thành công!!!`,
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
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required/>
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
                 // defaultValue={tbDimension.DimensionCode?tbDimension.Totaling:[]}
                  value={tbDimension.Totaling?tbDimension.Totaling:[]}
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

export default DimensionValueAddNewRow;
