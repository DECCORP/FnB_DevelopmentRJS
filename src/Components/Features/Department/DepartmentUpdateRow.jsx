import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import {
  strSQLTotaling,
  strSQLAccountType,
  strSQLResponsibilityCenter,
  strSQLSourceCode,
  strSQLWorkShopCode
} from "../../../SQLQueries/DepartmentQueries";
import moment from "moment";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";

function DepartmentUpdateRow({
  idsql,
  pwsql,
  initDepartment,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
  srcOrder,
  resOrder
}) {
  const [tbDepartment, setTBDepartment] = useState(initDepartment);
  const [isLoading, setIsLoading] = useState(false);



  useEffect(() => {
    setTBDepartment(initDepartment);
  }, [initDepartment?.RowID]);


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
        [name]: value.toString().replace(/,/g, "|")
      }));
    }
  };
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
    let message = '';
    let result = ''
    let CheckResult = listDef.filter((item) => {
      return item.Code === tbDepartment.Code && parseInt(item.RowID) !== parseInt(tbDepartment.RowID);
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
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [Department] set 
                  [Code] = N'${AccessData.IsDBNULL(tbDepartment.Code,"" )}',
                  [Name] = N'${AccessData.IsDBNULL(tbDepartment.Name,"" )}',
                  [Description] = N'${AccessData.IsDBNULL(tbDepartment.Description,"" )}',
                  [Address] = N'${AccessData.IsDBNULL(tbDepartment.Address,"" )}',
                  [Contact] = N'${AccessData.IsDBNULL(tbDepartment.Contact,"" )}',
                  [Source Code] = N'${AccessData.IsDBNULL(tbDepartment.SourceCode,"" )}',
                  [Responsibility Center] = N'${AccessData.IsDBNULL(tbDepartment.ResponsibilityCenter,"" )}',
                  [Account Type] = N'${AccessData.IsDBNULL(tbDepartment.AccountType,0 )}',
                  [Totaling] = N'${AccessData.IsDBNULL(tbDepartment.Totaling,"" )}',
                  [Indentation] = N'${AccessData.IsDBNULL(tbDepartment.Indentation,0 )}',
                  [WorkShop Code] = N'${AccessData.IsDBNULL(tbDepartment.WorkShopCode,"" )}',
                  [Last User Modified] = N'${AccessData.IsDBNULL(userID,"" )}',
                  [Last Date Modified] = '${moment(new Date()).format("yyyy-MM-DD")}'
                  WHERE [RowID] = ${tbDepartment.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbDepartment.Code} - ${tbDepartment.Name} thành công!!!`,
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
                  value={tbDepartment.Totaling?tbDepartment.Totaling.split("|"):[]}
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

export default DepartmentUpdateRow;
