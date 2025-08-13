import Modal from "../../Common/Modal";
import * as Icons from "react-icons/bs";
import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import Input from "../../Common/Input";
import SelectList from "../../Common/SelectList";
import moment from "moment";
import { useState,useEffect } from "react";
import {
  strSQLGLAccount,
  strSQLGLAccount2,
  strSQLGLAccount3,
  strSQLGLAccount4,
} from "../../../SQLQueries/VendorPostingGroupQueries";
import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";

function VendorPostingGroupReadRow({ initVendorPostingGroup, idsql, pwsql}) {
  const [tbVendorPostingGroup, setTBVendorPostingGroup] = useState(
    initVendorPostingGroup
  );
   const [isLoading, setIsLoading] = useState(false);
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
  useEffect(() => {
    setTBVendorPostingGroup(initVendorPostingGroup);
    //setcheckmul(tbFinancial.GLBalanceAccount.split(","));
  }, [initVendorPostingGroup?.RowID]);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-row"
        />
        <Modal.Body
          name="read-row"
          title="Xem thông tin dữ liệu"
          closeBtn
        //   titleBtn="Cập nhật"
        //   typeBtn="update"
        //   handleSubmit={handleSubmit}
        //   handleClear={handleClearCustomer}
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
                  value={tbVendorPostingGroup.Code}
                  onChange={handleChange}
                  readOnly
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
                  readOnly
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tài Khoản Phải Trả:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.PayablesAccount}
                  name="PayablesAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tài Khoản Trả Trước:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.PrepaidAccount}
                  name="PrepaidAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tài Khoản Đặt Cược:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.DepositeAccount}
                  name="DepositeAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Doanh Thu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.RevenueAccount}
                  name="RevenueAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Mở LC:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.LCAccount}
                  name="LCAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount3}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Phí Mở LC:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.LCExpenseAccount}
                  name="LCExpenseAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount3}
                  disabled
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Phải Trả Khác:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.OtherPayableAccount}
                  name="OtherPayableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Phải Thu Khác:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.OtherReceivableAccount}
                  name="OtherReceivableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount3}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK CK Thanh Toán:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.PaymentDiscountAccount}
                  name="PaymentDiscountAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK CK Thương Mại:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.TradeDiscountAccount}
                  name="TradeDiscountAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Phí DV:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.ServiceChargeAcc}
                  name="ServiceChargeAcc"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Phí Mua Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.PurchaseExpenseAccount}
                  name="PurchaseExpenseAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Thừa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.PaymentToleranceAccount}
                  name="PaymentToleranceAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Chi Thiếu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.PaymentToleranceSurplusAccount}
                  name="PaymentToleranceSurplusAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount4}
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Phải Trả (Trích Trước):" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbVendorPostingGroup.AgentPayableAccount}
                  name="AgentPayableAccount"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={tbDepartment.SourceCode}
                  strSQL={strSQLGLAccount2}
                  disabled
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default VendorPostingGroupReadRow;
