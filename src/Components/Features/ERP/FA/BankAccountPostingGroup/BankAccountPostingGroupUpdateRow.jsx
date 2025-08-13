import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import { useState,useEffect } from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { RiEdit2Line } from "react-icons/ri";
import { strSQLBankPayableAccount,strSQLInternalAndPayment,strSQLGLBankAccountNo } from "../../../../../SQLQueries/ERP/FA/BankAccountPostingGroupQueries";
import AccessData from "../../../../../AccessData/AccessData";

function BankAccountPostingGroupUpdateRow({
  idsql,
  pwsql,
  initBankAccountPostingGroup,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
}) {
  const [tbBankAcountPostingGroup, setTBBankAcountPostingGroup] = useState(
    initBankAccountPostingGroup
  ); 
   const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setTBBankAcountPostingGroup(initBankAccountPostingGroup);
  }, [initBankAccountPostingGroup?.RowID]);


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
    let message = '';
    let result = ''
    let CheckResult = listDef.filter((item) => {
      return item.Code === tbBankAcountPostingGroup.Code && parseInt(item.RowID) !== parseInt(tbBankAcountPostingGroup.RowID);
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
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [Bank Account Posting Group] set 
        [Code] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.Code,"" )}',
        [Description] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.Description,"" )}',
        [G_L Bank Account No_] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.GLBankAccountNo,"" )}',
        [Internal AR] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.InternalAR,"" )}',
        [Internal AP] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.InternalAP,"" )}',
        [Payment Tolerance Account] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.PaymentToleranceAccount,"" )}',
        [Payment Tolerance Surplus Account] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.PaymentToleranceSurplusAccount,"" )}',
        [Bank Payable Account] = N'${AccessData.IsDBNULL(tbBankAcountPostingGroup.BankPayableAccount,"" )}'
        WHERE [RowID] = ${tbBankAcountPostingGroup.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbBankAcountPostingGroup.Code} - ${tbBankAcountPostingGroup.Description} thành công!!!`,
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
                  value={tbBankAcountPostingGroup.GLBankAccountNo}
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
                  value={tbBankAcountPostingGroup.InternalAR}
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
                  value={tbBankAcountPostingGroup.InternalAP}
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
                  value={tbBankAcountPostingGroup.PaymentToleranceAccount}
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
                  value={tbBankAcountPostingGroup.PaymentToleranceSurplusAccount}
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
                  value={tbBankAcountPostingGroup.BankPayableAccount}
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

export default BankAccountPostingGroupUpdateRow;
