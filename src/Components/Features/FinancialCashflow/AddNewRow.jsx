import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import SelectList from "../../Common/SelectList";
import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import {
  strSQLAccounttype,
  strSQLGLAccount,
} from "../../../SQLQueries/FinancialBalanceSheet";

import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import { FaPlus } from "react-icons/fa";

function AddNewRow({
  idsql,
  pwsql,
  initFinancial,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbFinancial, setTBFinancial] = useState(initFinancial);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBFinancial((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBFinancial((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleCheckbox = (name) => {
    setTBFinancial((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBFinancial(initFinancial);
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
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test(tbFinancial.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
      result = "Error";
      message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    }
    
    if (tbFinancial.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã!!!.\r\n";
    }    
    else {
      let CheckResult = listDef.filter((item) => {
        return item.Code === tbFinancial.Code;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbFinancial.Code + " đã tồn tại!!!.\r\n ";
      }
    }
    if (tbFinancial.Mark.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập Mark!!!.\r\n";
    }
    if (result!=="") {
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
        "[Code],[Description],[Lecture],[Account Type],[Totaling],[GLAccount],[GL Balance Account],[Mark],[Print],[Name]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Financial Cashflow",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];

        strSql = strSql.replaceAll(
          "_0Code0_",
          AccessData.IsDBNULL(tbFinancial.Code, "")
        );
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbFinancial.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0Description0_",
          AccessData.IsDBNULL(tbFinancial.Description, "")
        );
        strSql = strSql.replaceAll(
          "_0Lecture0_",
          AccessData.IsDBNULL(tbFinancial.Lecture, "")
        );
        strSql = strSql.replaceAll(
          "_0Account Type0_",
          AccessData.IsDBNULL(tbFinancial.AccountType, 0)
        );
        strSql = strSql.replaceAll(
          "_0Totaling0_",
          AccessData.IsDBNULL(tbFinancial.Totaling, "")
        );
        strSql = strSql.replaceAll(
          "_0GLAccount0_",
          AccessData.IsDBNULL(tbFinancial.GLAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0GL Balance Account0_",
          AccessData.IsDBNULL(
            tbFinancial.GLBalanceAccount.toString().replace(/,/g, "|"),
            ""
          )
        );
        strSql = strSql.replaceAll(
          "_0Mark0_",
          AccessData.IsDBNULL(tbFinancial.Mark, 0)
        );
        strSql = strSql.replaceAll(
          "_0Print0_",
          AccessData.IsDBNULL(tbFinancial.Print, 1)
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          setTBFinancial(initFinancial)
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbFinancial.Code.toString()} - ${tbFinancial.Name.toString()} thành công!!!`,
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
          titleBtn={tbFinancial.Code.length < 1 ? null : "Thêm mới"}
          typeBtn="success"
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
                  //type="number"
                  id="Code"
                  name="Code"
                  value={tbFinancial.Code}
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
                  //type="number"
                  id="Name"
                  name="Name"
                  value={tbFinancial.Name}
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
                  value={tbFinancial.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thuyết Minh:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Lecture"
                  name="Lecture"
                  value={tbFinancial.Lecture}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbFinancial.AccountType}
                  //Value={tbFinancial.AccountType}
                  name="AccountType"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLAccounttype}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Công Thức (Biến Số La Mã):" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Totaling"
                  name="Totaling"
                  value={tbFinancial.Totaling}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tài Khoản:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbFinancial.GLAccount}
                  name="GLAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLGLAccount}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Đối Ứng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  // defaultValue={tbFinancial.GLBalanceAccount}
                  name="GLBalanceAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  allowClear={true}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLGLAccount}
                  mode="multiple"
                  //options={convertToOptionList2(tbFinancial.GLBalanceAccount)}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mark:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="Mark"
                  name="Mark"
                  value={tbFinancial.Mark}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Print:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbFinancial.Print}
                  onChange={() => handleCheckbox("Print")}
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

export default AddNewRow;
