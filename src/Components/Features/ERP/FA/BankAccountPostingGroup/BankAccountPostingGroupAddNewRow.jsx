import InputContainer from "../../../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import { useState } from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";

import { strSQLBankPayableAccount,strSQLInternalAndPayment,strSQLGLBankAccountNo } from "../../../../../SQLQueries/ERP/FA/BankAccountPostingGroupQueries";
import AccessData from "../../../../../AccessData/AccessData";
import Notic from "../../../../Common/Notic";

function BankAccountPostingGroupAddNewRow({
  idsql,
  pwsql,
  initBankAccountPostingGroup,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
  userID,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbBankAcountPostingGroup, setTBBankAcountPostingGroup] = useState(
    initBankAccountPostingGroup
  );
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBBankAcountPostingGroup((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBBankAcountPostingGroup((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  
  const handleCheckbox = (name) => {
    setTBBankAcountPostingGroup((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBBankAcountPostingGroup(initBankAccountPostingGroup);
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let CheckResult = listDef.filter((item) => {
      return item.Code === tbBankAcountPostingGroup.Code;
    });
    if (CheckResult.length > 0) {
      result = "Error";
      message += "Mã " + tbBankAcountPostingGroup.Code + " đã tồn tại!!!.\r\n ";
    }
    if (AccessData.CheckValidString(tbBankAcountPostingGroup.Code) !== true) {
      result = "Error";
      message += "Mã " + tbBankAcountPostingGroup.Code + " không đúng!!!.\r\n";
    }
    if (tbBankAcountPostingGroup.Code.length < 1) {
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
        "[Code],[Description],[G_L Bank Account No_],[Internal AR],[Internal AP],[Payment Tolerance Account],[Payment Tolerance Surplus Account],[Bank Payable Account]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Bank Account Posting Group",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];

        strSql = strSql.replaceAll(
          "_0Code0_",
          AccessData.IsDBNULL(tbBankAcountPostingGroup.Code, "")
        );
        strSql = strSql.replaceAll(
          "_0Description0_",
          AccessData.IsDBNULL(tbBankAcountPostingGroup.Description, "")
        );
        strSql = strSql.replaceAll(
          "_0G_L Bank Account No_0_",
          AccessData.IsDBNULL(tbBankAcountPostingGroup.GLBankAccountNo, "")
        );
        strSql = strSql.replaceAll(
          "_0Internal AR0_",
          AccessData.IsDBNULL(tbBankAcountPostingGroup.InternalAR, "")
        );
        strSql = strSql.replaceAll(
          "_0Internal AP0_",
          AccessData.IsDBNULL(tbBankAcountPostingGroup.InternalAP, "")
        );
        strSql = strSql.replaceAll(
          "_0Payment Tolerance Account0_",
          AccessData.IsDBNULL(
            tbBankAcountPostingGroup.PaymentToleranceAccount,
            ""
          )
        );
        strSql = strSql.replaceAll(
          "_0Payment Tolerance Surplus Account0_",
          AccessData.IsDBNULL(
            tbBankAcountPostingGroup.PaymentToleranceSurplusAccount,
            ""
          )
        );
        strSql = strSql.replaceAll(
          "_0Bank Payable Account0_",
          AccessData.IsDBNULL(tbBankAcountPostingGroup.BankPayableAccount, "")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          setTBBankAcountPostingGroup(initBankAccountPostingGroup);
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbBankAcountPostingGroup.Code.toString()} - ${tbBankAcountPostingGroup.Description.toString()} thành công!!!`,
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
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbBankAcountPostingGroup.Code}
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
                  value={tbBankAcountPostingGroup.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tài Khoản Ngân Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="GLBankAccountNo"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLBankAccountNo}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Phải Thu Nội Bộ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="InternalAR"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLInternalAndPayment}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Phải Trả Nội Bộ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="InternalAP"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLInternalAndPayment}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Thừa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaymentToleranceAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLInternalAndPayment}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Thiếu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaymentToleranceSurplusAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLInternalAndPayment}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Phải Trả (Trích Trước):" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="BankPayableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLBankPayableAccount}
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

export default BankAccountPostingGroupAddNewRow;
