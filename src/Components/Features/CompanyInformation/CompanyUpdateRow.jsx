import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
// import * as IconsRi from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { strSQLCountryCode, strSQLCity } from "../../../SQLQueries/CompanyInformationQueries";
// import moment from "moment";
// import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
import { RiEdit2Line } from "react-icons/ri";
//import Notic from "../../Common/Notic";

function CompanyUpdateRow({
  idsql,
  pwsql,
  initCompany,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbCompany, setTBCompany] = useState(initCompany);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBCompany(initCompany);
  }, [initCompany?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBCompany((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    if (name === "CountryCode") {
      setTBCompany((pre) => ({
        ...pre,
        ["City"]: "",
        [name]: value,
      }));
    } else {
      setTBCompany((pre) => ({
        ...pre,
        [name]: value,
      }));
    }
  };

  // const handleCheckbox = (name) => {
  //   setTBCompany((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClearCustomer = () => {
    setTBCompany(initCompany);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    // if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
    //   result = "Error";
    //   message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    // }
    if (tbCompany.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên!!!.\r\n";

    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [Company Information] set 
        [Name] = N'${AccessData.IsDBNULL(tbCompany.Name, "")}'
        ,[Ship-to Name 2] = N'${AccessData.IsDBNULL(tbCompany.ShiptoName2, "")}'
        ,[Address] = N'${AccessData.IsDBNULL(tbCompany.Address, "")}'
        ,[Ship-to Address 2] = N'${AccessData.IsDBNULL(tbCompany.ShiptoAddress2, "")}'
        ,[Name 2] = N'${AccessData.IsDBNULL(tbCompany.Name2, "")}'
        ,[Country Code] = N'${AccessData.IsDBNULL(tbCompany.CountryCode, "")}'
        ,[City] = N'${AccessData.IsDBNULL(tbCompany.City, "")}'
        ,[Phone No_] = N'${AccessData.IsDBNULL(tbCompany.PhoneNo, "")}'
        ,[Phone No_ 2] = N'${AccessData.IsDBNULL(tbCompany.PhoneNo2, "")}'
        ,[Fax No_] = N'${AccessData.IsDBNULL(tbCompany.FaxNo, "")}'
        ,[E-Mail] = N'${AccessData.IsDBNULL(tbCompany.EMail, "")}'
        ,[Home Page] = N'${AccessData.IsDBNULL(tbCompany.HomePage, "")}'
        ,[Company Type] = N'${AccessData.IsDBNULL(tbCompany.CompanyType, "")}'
        ,[Type] = N'${AccessData.IsDBNULL(tbCompany.Type, "")}'
        WHERE [RowID] = ${tbCompany.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
         ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbCompany.Name} thành công!!!`,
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
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Tên:" required />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="Name"
                  name="Name"
                  value={tbCompany.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Tên Tiếng Anh:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="ShiptoName2"
                  name="ShiptoName2"
                  value={tbCompany.ShiptoName2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Địa Chỉ:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="Address"
                  name="Address"
                  value={tbCompany.Address}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Địa Chỉ Tiếng Anh:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="ShiptoAddress2"
                  name="ShiptoAddress2"
                  value={tbCompany.ShiptoAddress2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Tên 2:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="Name2"
                  name="Name2"
                  value={tbCompany.Name2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Mã Quốc Gia:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full rounded-md">
                <SelectList
                  defaultValue={tbCompany.CountryCode}
                  name="CountryCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCountryCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Thành Phố:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full rounded-md">
                <SelectList
                  value={tbCompany.City}
                  name="City"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={tbCompany.CountryCode}
                  strSQL={strSQLCity(tbCompany.CountryCode)}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Số Điện Thoại:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="PhoneNo"
                  name="PhoneNo"
                  value={tbCompany.PhoneNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Số Điện Thoại 2:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="PhoneNo2"
                  name="PhoneNo2"
                  value={tbCompany.PhoneNo2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Số FAX:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="FaxNo"
                  name="FaxNo"
                  value={tbCompany.FaxNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="E-Mail:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="EMail"
                  name="EMail"
                  value={tbCompany.EMail}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Trang Chủ:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="HomePage"
                  name="HomePage"
                  value={tbCompany.HomePage}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Company Type:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="CompanyType"
                  name="CompanyType"
                  value={tbCompany.CompanyType}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Type:" />
              </div>
             <div className="w-3/4 max-[450px]:w-full border rounded-md">
                <Input
                  //type="number"
                  id="Type"
                  name="Type"
                  value={tbCompany.Type}
                  onChange={handleChange}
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

export default CompanyUpdateRow;
