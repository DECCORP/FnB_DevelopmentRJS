import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import {
  strSQLGLAccount,
  strSQLGLAccount2,
  strSQLGLAccount3,
  strSQLGLAccount4,
} from "../../../SQLQueries/VendorPostingGroupQueries";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";

function VendorPostingGroupUpdateRow({
  idsql,
  pwsql,
  initVendorPostingGroup,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
}) {
  const [tbVendorPostingGroup, setTBVendorPostingGroup] = useState(
    initVendorPostingGroup
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setTBVendorPostingGroup(initVendorPostingGroup);
  }, [initVendorPostingGroup?.RowID]);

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
      let strSql = " UPDATE [Vendor Posting Group] set ";
      strSql +=
        "[Code] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.Code, "") +
        "',";
      strSql +=
        "[Description] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.Description, "") +
        "',";
      strSql +=
        "[Payables Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.PayablesAccount, "") +
        "',";
      strSql +=
        "[Prepaid Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.PrepaidAccount, "") +
        "',";
      strSql +=
        "[Deposite Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.DepositeAccount, "") +
        "',";
      strSql +=
        "[Revenue Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.RevenueAccount, "") +
        "',";
      strSql +=
        "[LC Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.LCAccount, "") +
        "',";
      strSql +=
        "[LC Expense Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.LCExpenseAccount, "") +
        "',";
      strSql +=
        "[Other Payable Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.OtherPayableAccount, "") +
        "',";
      strSql +=
        "[Other Receivable Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.OtherReceivableAccount, "") +
        "',";
      strSql +=
        "[Payment Discount Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.PaymentDiscountAccount, "") +
        "',";
      strSql +=
        "[Trade Discount Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.TradeDiscountAccount, "") +
        "',";
      strSql +=
        "[Service Charge Acc_] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.ServiceChargeAcc, "") +
        "',";
      strSql +=
        "[Purchase Expense Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.PurchaseExpenseAccount, "") +
        "',";
      strSql +=
        "[Payment Tolerance Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.PaymentToleranceAccount, "") +
        "',";
      strSql +=
        "[Payment Tolerance Surplus Account] = N'" +
        AccessData.IsDBNULL(
          tbVendorPostingGroup.PaymentToleranceSurplusAccount,
          ""
        ) +
        "',";
      strSql +=
        "[Agent Payable Account] = N'" +
        AccessData.IsDBNULL(tbVendorPostingGroup.AgentPayableAccount, "") +
        "'";

      strSql += " WHERE [RowID] = " + tbVendorPostingGroup.RowID;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbVendorPostingGroup.Code} - ${tbVendorPostingGroup.Description} thành công!!!`,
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
                  value={tbVendorPostingGroup.PayablesAccount}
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
                  value={tbVendorPostingGroup.PrepaidAccount}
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
                  value={tbVendorPostingGroup.DepositeAccount}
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
                  value={tbVendorPostingGroup.RevenueAccount}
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
                  value={tbVendorPostingGroup.LCAccount}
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
                  value={tbVendorPostingGroup.LCExpenseAccount}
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
                  value={tbVendorPostingGroup.OtherPayableAccount}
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
                  value={tbVendorPostingGroup.OtherReceivableAccount}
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
                  value={tbVendorPostingGroup.PaymentDiscountAccount}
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
                  value={tbVendorPostingGroup.TradeDiscountAccount}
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
                  value={tbVendorPostingGroup.ServiceChargeAcc}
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
                  value={tbVendorPostingGroup.PurchaseExpenseAccount}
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
                  value={tbVendorPostingGroup.PaymentToleranceAccount}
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
                  value={tbVendorPostingGroup.PaymentToleranceSurplusAccount}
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
                  value={tbVendorPostingGroup.AgentPayableAccount}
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

export default VendorPostingGroupUpdateRow;
