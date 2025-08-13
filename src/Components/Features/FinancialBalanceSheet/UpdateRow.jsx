import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

function UpdateRow({
  idsql,
  pwsql,
  initFinancial,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbFinancial, setTBFinancial] = useState(initFinancial);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBFinancial(initFinancial);
  }, [initFinancial?.RowID]);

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
    let message = '';
    let result = ''
    if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
      result = "Error";
      message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    }
    if (tbFinancial.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã!!!.\r\n";

    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [Financial Balance Sheet] set [Code] = N'${AccessData.IsDBNULL(tbFinancial.Code, "")}',[Description] = N'${AccessData.IsDBNULL(tbFinancial.Description, "")}',[Account Type]=${AccessData.IsDBNULL(tbFinancial.AccountType, 0)}, [GLAccount] = ${AccessData.IsDBNULL(tbFinancial.GLAccount, 0)},[Mark] = ${AccessData.IsDBNULL(tbFinancial.Mark, 0)}
        ,[Name] =N'${AccessData.IsDBNULL(tbFinancial.Name, "")}',[Print] = ${AccessData.IsDBNULL(tbFinancial.Print, 1)},[Ord] = ${AccessData.IsDBNULL(tbFinancial.Ord, 0)},[Totaling] =N'${AccessData.IsDBNULL(tbFinancial.Totaling, "")}',[Lecture] =N'${AccessData.IsDBNULL(tbFinancial.Lecture, "")}'
        WHERE [RowID] = ${tbFinancial.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
         ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        // setNotic({
        //   result: "success",
        //   message: `Bạn đã cập nhật ${tbFinancial.Code} - ${tbFinancial.Name} thành công!!!`,
        // });
        return ;//{ status: "success" };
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
          titleBtn={tbFinancial.Code.length < 1 ? null : "Cập nhật"}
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
                  defaultValue={tbFinancial.AccountType.toString()}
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
                  allowClear={true}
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
                <Label name="Mark:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbFinancial.Mark}
                  name="Mark"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLMark}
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
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ord:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbFinancial.Ord.toString()}
                  name="Ord"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOrd}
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

export default UpdateRow;
