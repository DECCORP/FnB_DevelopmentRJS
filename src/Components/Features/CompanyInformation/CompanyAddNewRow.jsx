import InputContainer from "../../Container/InputContainer";
// import * as IconsFa from "react-icons/fa6";
import Label from "../../Common/Label";
// import moment from "moment";
import SelectList from "../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import { strSQLCountryCode, strSQLCity } from "../../../SQLQueries/CompanyInformationQueries";
// import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import { FaPlus } from "react-icons/fa6";

function CompanyAddNewRow({
  idsql,
  pwsql,
  initCompany,
 // ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbCompany, setTBCompany] = useState(initCompany);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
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
// console.log( typeof tbCompany.CountryCode)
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
    // let CheckResult = listDef.filter((item) => {
    //   return item.ItemNo === tbSalary.ItemNo && moment(item.StartDate).format('yyyy/MM/DD') === moment(tbSalary.StartDate).format('yyyy/MM/DD');
    // });
    // if (CheckResult.length > 0) {
    //   result = "Error";
    //   message += "Mã " + tbSalary.ItemNo + ", " + moment(tbSalary.StartDate).format('MM/DD/yyyy') + " đã tồn tại!!!.\r\n ";
    // }
    // if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
    //   result = "Error";
    //   message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    // }
    if (tbCompany.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên!!!.\r\n";

    }

    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    else {
      // const no = await AccessData.GenerateOrderNo(
      //   idsql,
      //   pwsql,
      //   "Customer",
      //   "AND [Type] = 1"
      // );
      let strcolin = "[Name],[Ship-to Name 2],[Address],[Ship-to Address 2],[Name 2],[Country Code],[City],[Phone No_],[Phone No_2],[Fax No_],[E-Mail],[Home Page],[Company Type],[Type]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Company Information",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Name0_', AccessData.IsDBNULL(tbCompany.Name, ''));
        strSql = strSql.replaceAll('_0Ship-to Name 20_', AccessData.IsDBNULL(tbCompany.ShiptoName2, ''));
        strSql = strSql.replaceAll('_0Address0_', AccessData.IsDBNULL(tbCompany.Address, ''));
        strSql = strSql.replaceAll('_0Ship-to Address 20_', AccessData.IsDBNULL(tbCompany.ShiptoAddress2, ''));
        strSql = strSql.replaceAll('_0Name 20_', AccessData.IsDBNULL(tbCompany.Name2, ''));
        strSql = strSql.replaceAll('_0Country Code0_', AccessData.IsDBNULL(tbCompany.CountryCode, ''));
        strSql = strSql.replaceAll('_0City0_', AccessData.IsDBNULL(tbCompany.City, ''));
        strSql = strSql.replaceAll('_0Phone No_0_', AccessData.IsDBNULL(tbCompany.PhoneNo, ''));
        strSql = strSql.replaceAll('_0Phone No_20_', AccessData.IsDBNULL(tbCompany.PhoneNo2, ''));
        strSql = strSql.replaceAll('_0Fax No_0_', AccessData.IsDBNULL(tbCompany.FaxNo, ''));
        strSql = strSql.replaceAll('_0E-Mail0_', AccessData.IsDBNULL(tbCompany.EMail, ''));
        strSql = strSql.replaceAll('_0Home Page0_', AccessData.IsDBNULL(tbCompany.HomePage, ''));
        strSql = strSql.replaceAll('_0Company Type0_', AccessData.IsDBNULL(tbCompany.CompanyType, ''));
        strSql = strSql.replaceAll('_0Type0_', AccessData.IsDBNULL(tbCompany.Type, ''));


        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBCompany(initCompany)
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbCompany.Name.toString()} thành công!!!`,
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
               <div className="w-1/4 max-[450px]:w-full pl-2"> 
                <Label name="Tên:" required/>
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
             <div className="w-3/4 max-[450px]:w-full">
                <SelectList
                  //defaultValue={tbCompany.CountryCode.toString()}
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
             <div className="w-3/4 max-[450px]:w-full">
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

export default CompanyAddNewRow;
