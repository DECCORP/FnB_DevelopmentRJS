import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";
import SelectList from "../../Common/SelectList";
import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import {
  strSQLGLAccount,
  strSQLGLAccount2,
  strSQLGLAccount3,
  strSQLGLAccount4,
} from "../../../SQLQueries/VendorPostingGroupQueries";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function VendorPostingGroupAddNewRow({
  idsql,
  pwsql,
  initVendorPostingGroup,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
  userID,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbVendorPostingGroup, setTBVendorPostingGroup] = useState(
    initVendorPostingGroup
  );
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBVendorPostingGroup((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleSelect = (name, value) => {
    setTBVendorPostingGroup((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  // setTBDepartment((pre) => ({
  //   ...pre,
  //   [name]: value,
  // }));

  const handleCheckbox = (name) => {
    setTBVendorPostingGroup((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBVendorPostingGroup(initVendorPostingGroup);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";

    if (AccessData.CheckValidString(tbVendorPostingGroup.Code) !== true) {
      result = "Error";
      message += "Mã " + tbVendorPostingGroup.Code + " không đúng!!!.\r\n";
    }
    if (tbVendorPostingGroup.Code.length < 1) {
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
        "[Code],[Description],[Payables Account],[Prepaid Account],[Deposite Account],[Revenue Account],[LC Account],[LC Expense Account],[Other Payable Account],[Other Receivable Account],[Payment Discount Account],[Trade Discount Account],[Service Charge Acc_],[Purchase Expense Account],[Payment Tolerance Account],[Payment Tolerance Surplus Account],[Agent Payable Account]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Vendor Posting Group",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];

        strSql = strSql.replaceAll(
          "_0Code0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.Code, "")
        );
        strSql = strSql.replaceAll(
          "_0Description0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.Description, "")
        );
        strSql = strSql.replaceAll(
          "_0Payables Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.PayablesAccount,"")
        );
        strSql = strSql.replaceAll(
          "_0Prepaid Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.PrepaidAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Deposite Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.DepositeAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Revenue Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.RevenueAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0LC Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.LCAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0LC Expense Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.LCExpenseAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Other Payable Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.OtherPayableAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Other Receivable Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.OtherReceivableAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Payment Discount Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.PaymentDiscountAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Trade Discount Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.TradeDiscountAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Service Charge Acc_0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.ServiceChargeAcc, "")
        );
        strSql = strSql.replaceAll(
          "_0Purchase Expense Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.PurchaseExpenseAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Payment Tolerance Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.PaymentToleranceAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Payment Tolerance Surplus Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.PaymentToleranceSurplusAccount, "")
        );
        strSql = strSql.replaceAll(
          "_0Agent Payable Account0_",
          AccessData.IsDBNULL(tbVendorPostingGroup.AgentPayableAccount, "")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          setTBVendorPostingGroup(initVendorPostingGroup);
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbVendorPostingGroup.Code.toString()} - ${tbVendorPostingGroup.Description.toString()} thành công!!!`,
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
                  value={tbVendorPostingGroup.Code}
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
                  value={tbVendorPostingGroup.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tài Khoản Phải Trả:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PayablesAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tài Khoản Trả Trước:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PrepaidAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tài Khoản Đặt Cược:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DepositeAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Doanh Thu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="RevenueAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount}
                />
              </div>
            </InputContainer>
          
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Mở LC:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="LCAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount3}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Chi Phí Mở LC:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="LCExpenseAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount3}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Phải Trả Khác:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="OtherPayableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Phải Thu Khác:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="OtherReceivableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount3}
                />
              </div>
            </InputContainer>
          
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK CK Thanh Toán:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaymentDiscountAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                />
              </div>
            </InputContainer>
          
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK CK Thương Mại:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="TradeDiscountAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Chi Phí DV:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="ServiceChargeAcc"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount}
                />
              </div>
            </InputContainer>
          
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Chi Phí Mua Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PurchaseExpenseAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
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
                  strSQL={strSQLGLAccount2}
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
                  strSQL={strSQLGLAccount4}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="TK Phải Trả (Trích Trước):" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AgentPayableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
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

export default VendorPostingGroupAddNewRow;
