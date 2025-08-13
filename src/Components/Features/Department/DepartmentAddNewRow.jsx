import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";
import moment from "moment";
import SelectList from "../../Common/SelectList";
import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import {
  strSQLTotaling,
  strSQLAccountType,
  strSQLResponsibilityCenter,
  strSQLSourceCode,
  strSQLWorkShopCode
} from "../../../SQLQueries/DepartmentQueries";

import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function DepartmentAddNewRow({
  idsql,
  pwsql,
  initDepartment,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
  userID,
  srcOrder,
  resOrder
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbDepartment, setTBDepartment] = useState(initDepartment);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDepartment((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleSelect = (name, value) => {
    if (name === "SourceCode") {
      setTBDepartment((pre) => ({
        ...pre,
        ["ResponsibilityCenter"]: "",
        ["Totaling"]: "",
        [name]: value,
      }));
    } 
    
    else {
      setTBDepartment((pre) => ({
        ...pre,
        [name]: value,
      }));
    }
  };
  // setTBDepartment((pre) => ({
  //   ...pre,
  //   [name]: value,
  // }));

  // const handleCheckbox = (name) => {
  //   setTBDepartment((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClearCustomer = () => {
    setTBDepartment(initDepartment);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let CheckResult = listDef.filter((item) => {
      return item.Code === tbDepartment.Code;
    });
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test( tbDepartment.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else if (CheckResult.length > 0) {
      result = "Error";
      message += "Mã " + tbDepartment.Code + " đã tồn tại!!!.\r\n ";
    }
    else if (AccessData.CheckValidString(tbDepartment.Code) !== true) {
      result = "Error";
      message += "Mã " + tbDepartment.Code + " không đúng!!!.\r\n";
    }
    else if (tbDepartment.Code.length < 1) {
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
        "[Code],[Name],[Description],[Address],[Contact],[Source Code],[Responsibility Center], [Account Type],[Totaling],[Indentation],[WorkShop Code],[Last Date Modified],[Last User Modified]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Department",
        strcolin
      );
      if (H) {

        let strSql = H.value[0];

        strSql = strSql.replaceAll(
          "_0Code0_",
          AccessData.IsDBNULL(tbDepartment.Code, "")
        );
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbDepartment.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0Description0_",
          AccessData.IsDBNULL(tbDepartment.Description, "")
        );
        strSql = strSql.replaceAll(
          "_0Address0_",
          AccessData.IsDBNULL(tbDepartment.Address, "")
        );
        strSql = strSql.replaceAll(
          "_0Contact0_",
          AccessData.IsDBNULL(tbDepartment.Contact, "")
        );
        strSql = strSql.replaceAll(
          "_0Source Code0_",
          AccessData.IsDBNULL(tbDepartment.SourceCode, "")
        );
        strSql = strSql.replaceAll(
          "_0Responsibility Center0_",
          AccessData.IsDBNULL(tbDepartment.ResponsibilityCenter, "")
        );
        strSql = strSql.replaceAll(
          "_0Account Type0_",
          AccessData.IsDBNULL(tbDepartment.AccountType, 0)
        );
        strSql = strSql.replaceAll(
          "_0Totaling0_",
          AccessData.IsDBNULL(tbDepartment.Totaling.toString().replace(/,/g, "|"), "")
        );
        strSql = strSql.replaceAll(
          "_0Indentation0_",
          AccessData.IsDBNULL(tbDepartment.Indentation, 0)
        );
        strSql = strSql.replaceAll(
          "_0WorkShop Code0_",
          AccessData.IsDBNULL(tbDepartment.WorkShopCode, "")
        );
        strSql = strSql.replaceAll(
          "_0Last User Modified0_",
          AccessData.IsDBNULL(userID, "")
        );
        strSql = strSql.replaceAll(
          "_0Last Date Modified0_",
          moment(new Date()).format("yyyy-MM-DD")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          setTBDepartment(initDepartment)
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbDepartment.Code.toString()} - ${tbDepartment.Name.toString()} thành công!!!`,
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
                  value={tbDepartment.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên Gọi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDepartment.Name}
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
                  id="Description"
                  name="Description"
                  value={tbDepartment.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Address"
                  name="Address"
                  value={tbDepartment.Address}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người Liên Hệ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Contact"
                  name="Contact"
                  value={tbDepartment.Contact}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đơn Vị/Chi Nhánh:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDepartment.SourceCode}
                  name="SourceCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSourceCode}
                  //allowClear
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Trung Tâm KD:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  //defaultValue={tbDepartment.ResponsibilityCenter}
                  value={tbDepartment.ResponsibilityCenter}
                  name="ResponsibilityCenter"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={tbDepartment.SourceCode}
                  //allowClear
                  strSQL={strSQLResponsibilityCenter(tbDepartment.SourceCode)}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDepartment.AccountType}
                  //value={tbDepartment.AccountType.toString()}
                  name="AccountType"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLAccountType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng Gộp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbDepartment.Totaling?tbDepartment.Totaling:[]}
                  name="Totaling"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={tbDepartment.SourceCode}
                  strSQL={strSQLTotaling(tbDepartment.SourceCode)}
                  mode="multiple"
                  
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
                  value={tbDepartment.Indentation}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân Xưởng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDepartment.WorkShopCode}
                  name="WorkShopCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLWorkShopCode(resOrder,srcOrder)}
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

export default DepartmentAddNewRow;
