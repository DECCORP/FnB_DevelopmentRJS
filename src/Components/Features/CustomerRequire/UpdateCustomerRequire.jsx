import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import {
  // strSQLCustomerPostingGroup,
  // strSQLPaymentMethodCode,
  strSQLPostCode,
  // strSQLVATBusinessPostingGroup,
  // strSQLReminderTermsCode,
  strSQLSalespersonCode,
  // strSQLCustomerPriceGroup,
  // strSQLCustomerTemplateCode,
  // strSQLLocationCode,
  // strSQLPaymentTermsCode,
} from "../../../SQLQueries/BHCustomerQueries";
import moment from "moment";
//import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { RiEdit2Line } from "react-icons/ri";
import { useAppContext } from "../../../Context/AppProvider";
import { IoMdImages } from "react-icons/io";

function UpdateCustomerRequire({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const [customer, setCustomer] = useState(itemSelect);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  useEffect(() => {
    setCustomer(itemSelect);
  }, [itemSelect?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setCustomer((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  // const handleCheckbox = (name) => {
  //   setCustomer((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClearCustomer = () => {
    setCustomer(itemSelect);
  };
  const OpenImage = (name) =>{
    let ss1 = "CustomerInfo&"+name;
    window.open("/Frames/ImageDisplay/" + ss1 + "/0/0/0", "_blank");
  }
  const handleSubmit = async () => {
    setLoading(true);
    let result = "";
    let message = "";
    let check = 0;
    const phoneNumberPattern = /^[0-9()-]+$/;
    if(!itemSelect || customer.No ==="" || customer.RowID < 1){
      result = "error";
      message = "Bạn chưa chọn dữ liệu khách hàng để cập nhật";
    }
    else if (!phoneNumberPattern.test(customer.PhoneNo)) {
      result = "error";
      message = "Số điện thoại không hợp lệ";
    }
    else if (customer.Name === "") {
      result = "error";
      message = "Tên khách hàng không được rỗng";
    }
    if (result!=="") {
      setLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    }
    else {
       let strSql =`SELECT TOP 1 a.[RowID], a.[Reminder Terms Code] [ReminderTermsCode], a.[No_] [No], a.[Name], a.[Name 2] [Name2], a.[Customer Template Code] [CustomerTemplateCode], a.[Customer Price Group] [CustomerPriceGroup], a.[VAT Registration No_] [VATRegistrationNo], a.[Base On] [BaseOn], a.[Address], a.[Post Code] [PostCode], a.[Phone No_] [PhoneNo], a.[E-Mail] [EMail], a.[Birth Date] [BirthDate], a.[Caution], a.[No_ 5] [No5], a.[Payment Method Code] [PaymentMethodCode], a.[Customer Posting Group] [CustomerPostingGroup], a.[VAT Bus_ Posting Group] [VATBusPostingGroup], a.[Payment Terms Code] [PaymentTermsCode], a.[Budgeted Amount] [BudgetedAmount], a.[Location Code] [LocationCode], a.[Salesperson Code] [SalespersonCode], a.[Search Name] [SearchName], a.[No_ 2] [No2], a.[Our Account No_] [OurAccountNo], a.[Pmt Discount Amount] [PmtDiscountAmount], a.[Allow Campaign] [AllowCampaign], a.[Allow Line Disc_] [AllowLineDisc], a.[Rebate Code] [RebateCode], a.[Reserve], a.[Priority], a.[Blocked], a.[Login ID] [LoginID], a.[Create Date] [CreateDate], a.[Last User Modified] [LastUserModified],a.[Longitude],a.[Latitude], a.[Last Date Modified] [LastDateModified],a.[Picture], a.[Status]
                    FROM [Customer] a
                    WHERE a.[No_] = N'${customer.No}';`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSql);
      if (h) {
        let list = h.value[0];
        if(list && list[0]){
          let item = list[0];
          strSql = "";          
          if (AccessData.IsDBNULL(item.ReminderTermsCode,"") !== AccessData.IsDBNULL(customer.ReminderTermsCode,"")) {
            strSql += "[Reminder Terms Code] = N'" + customer.ReminderTermsCode + "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.Name,"") !== AccessData.IsDBNULL(customer.Name,"")) {
            strSql += "[Name] = N'" + AccessData.IsDBNULL(customer.Name ,"")+ "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.Name2,"") !== AccessData.IsDBNULL(customer.Name2,"")) {
            strSql += "[Name 2] = N'" + AccessData.IsDBNULL(customer.Name2,"") + "',";
            check = 1;
          }
          // if (AccessData.IsDBNULL(item.CustomerTemplateCode,"") !== AccessData.IsDBNULL(customer.CustomerTemplateCode,"")) {
          //   strSql += "[Customer Template Code] = N'" + AccessData.IsDBNULL(customer.CustomerTemplateCode,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.CustomerPriceGroup,"") !== AccessData.IsDBNULL(customer.CustomerPriceGroup,"")) {
          //   strSql += "[Customer Price Group] = N'" + AccessData.IsDBNULL(customer.CustomerPriceGroup,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.VATRegistrationNo,"") !== AccessData.IsDBNULL(customer.VATRegistrationNo,"")) {
          //   strSql += "[VAT Registration No_] = N'" + AccessData.IsDBNULL(customer.VATRegistrationNo,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.BaseOn,"") !== AccessData.IsDBNULL(customer.BaseOn,"")) {
          //   strSql += "[Base On] = N'" + AccessData.IsDBNULL(customer.BaseOn,"") + "',";
          //   check = 1;
          // }
          if (AccessData.IsDBNULL(item.Address,"") !== AccessData.IsDBNULL(customer.Address,"")) {
            strSql += "[Address] = N'" + AccessData.IsDBNULL(customer.Address,"") + "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.PostCode,"") !== AccessData.IsDBNULL(customer.PostCode,"")) {
            strSql += "[Post Code] = N'" + AccessData.IsDBNULL(customer.PostCode,"") + "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.PhoneNo,"") !== AccessData.IsDBNULL(customer.PhoneNo,"")) {
            strSql += "[Phone No_] = N'" + AccessData.IsDBNULL(customer.PhoneNo,"") + "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.EMail,"") !== AccessData.IsDBNULL(customer.EMail,"")) {
            strSql += "[E-Mail] = N'" + AccessData.IsDBNULL(customer.EMail,"") + "',";
            check = 1;
          }
          if (moment(item.BirthDate).format("yyyy-MM-DD") !== moment(customer.BirthDate).format("yyyy-MM-DD")) {
            strSql += "[Birth Date] = N'" + moment(customer.BirthDate).format("yyyy-MM-DD") + "',";
            check = 1;
          }
          // if (AccessData.IsDBNULL(item.No5,"") !== AccessData.IsDBNULL(customer.No5,"")) {
          //   strSql += "[No_ 5] = N'" + AccessData.IsDBNULL(customer.No5,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.PaymentMethodCode,"") !== AccessData.IsDBNULL(customer.PaymentMethodCode,"")) {
          //   strSql += "[Payment Method Code] = N'" + AccessData.IsDBNULL(customer.PaymentMethodCode,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.CustomerPostingGroup,"") !== AccessData.IsDBNULL(customer.CustomerPostingGroup,"")) {
          //   strSql += "[Customer Posting Group] = N'" + AccessData.IsDBNULL(customer.CustomerPostingGroup,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.VATBusPostingGroup,"") !== AccessData.IsDBNULL(customer.VATBusPostingGroup,"")) {
          //   strSql += "[VAT Bus_ Posting Group] = N'" + AccessData.IsDBNULL(customer.VATBusPostingGroup ,"")+ "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.PaymentTermsCode ,"")!== AccessData.IsDBNULL(customer.PaymentTermsCode,"")) {
          //   strSql += "[Payment Terms Code] = N'" + AccessData.IsDBNULL(customer.PaymentTermsCode,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.BudgetedAmount,0) !== AccessData.IsDBNULL(customer.BudgetedAmount,0)) {
          //   strSql += "[Budgeted Amount] = " + AccessData.IsDBNULL(customer.BudgetedAmount,0) + ",";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.LocationCode,"") !== AccessData.IsDBNULL(customer.LocationCode,"")) {
          //   strSql += "[Location Code] = N'" + AccessData.IsDBNULL(customer.LocationCode,"") + "',";
          //   check = 1;
          // }
          // //strSql += "[Salesperson Code] = N'" + customer.SalespersonCode + "',";
          // if (AccessData.IsDBNULL(item.SearchName,"") !== AccessData.IsDBNULL(customer.SearchName,"")) {
          //   strSql += "[Search Name] = N'" + AccessData.IsDBNULL(customer.SearchName,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.No2,"") !== AccessData.IsDBNULL(customer.No2,"")) {
          //   strSql += "[No_ 2] = N'" + AccessData.IsDBNULL(customer.No2,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.OurAccountNo,"") !== AccessData.IsDBNULL(customer.OurAccountNo,"")) {
          //   strSql += "[Our Account No_] = N'" + AccessData.IsDBNULL(customer.OurAccountNo,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.PmtDiscountAmount,0) !== AccessData.IsDBNULL(customer.PmtDiscountAmount,0)) {
          //   strSql += "[Pmt Discount Amount] = " + AccessData.IsDBNULL(customer.PmtDiscountAmount,0) + ",";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.AllowCampaign,0) !== AccessData.IsDBNULL(customer.AllowCampaign,0)) {
          //   strSql += "[Allow Campaign] = " + AccessData.IsDBNULL(customer.AllowCampaign,0) + ",";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.AllowLineDisc,0) !== AccessData.IsDBNULL(customer.AllowLineDisc,0)) {
          //   strSql += "[Allow Line Disc_] = " + AccessData.IsDBNULL(customer.AllowLineDisc ,0)+ ",";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.RebateCode,"") !== AccessData.IsDBNULL(customer.RebateCode,"")) {
          //   strSql += "[Rebate Code] = N'" + AccessData.IsDBNULL(customer.RebateCode,"") + "',";
          //   check = 1;
          // }
          // if (AccessData.IsDBNULL(item.Blocked,0) !== AccessData.IsDBNULL(customer.Blocked,0)) {
          //   strSql += "[Blocked] = " + AccessData.IsDBNULL(customer.Blocked,0) + ",";
          //   check = 1;
          // }
          if (AccessData.IsDBNULL(item.Longitude,"") !== AccessData.IsDBNULL(customer.Longitude,"")) {
            strSql += "[Longitude] = N'" + AccessData.IsDBNULL(customer.Longitude,"") + "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.Latitude,"") !== AccessData.IsDBNULL(customer.Latitude,"")) {
            strSql += "[Latitude] = N'" + AccessData.IsDBNULL(customer.Latitude,"") + "',";
            check = 1;
          }
          if (AccessData.IsDBNULL(item.Picture,"") !== AccessData.IsDBNULL(customer.Picture,"")) {
            strSql += "[Picture] = N'" + AccessData.IsDBNULL(customer.Picture,"") + "',";
            check = 1;
          }

          let strSql2 = `UPDATE [Customer] set 
          ${strSql}
          [Last User Modified] = N'${userID}',
          [Last Date Modified] = N'${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}'
          WHERE [No_] = N'${customer.No}';
          UPDATE [Mobile Customer Update] set [Status]=2,[Last User Modified] = N'${userID}',[Last Date Modified] = N'${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' WHERE [RowID] = ${customer.RowID};
          `;
          let msss = "";
          if (check === 0) {
            strSql = `UPDATE [Mobile Customer Update] set [Status]=2,[Last User Modified] = N'${userID }',[Last Date Modified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss") }' WHERE [RowID] = ${customer.RowID };`;
            msss = "Thông tin cập nhật dữ liệu khách hàng "+customer.No+" không có thay đổi";
          }else{
            msss = `Bạn đã cập nhật ${customer.No} - ${customer.Name} thành công!!!`;
          }
          let pC = await AccessData.SetDatabase(idsql, idsql, strSql2);
          if (pC.value[0].toString() === "success") {
            ResetValueColumn();
            await GetListDef(PageF);
            setLoading(false);
            setNotic({
              result: "success",
              message: msss,
            });
            return { status: "success" };
          } else {
            setNotic({
              result: "error",
              message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
            });
            setLoading(false);
          }
        }else{
          setNotic({
              result: "error",
              message: `Lỗi không tìm thấy khách hàng ??? ${customer.No}`,
            });
            setLoading(false);
        }
      }     
    }
    setLoading(false); 
  };
  const LoadData = async () => {
        setCustomer(itemSelect);
    }

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Cập nhật thông tin khách hàng" />}
          opens="edit-bh-customer"
        />
        <Modal.Body
          name="edit-bh-customer"
          title={"Cập nhật thông tin khách hàng"}
          //closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
          handleLoad={LoadData}
          loadData={true}
        >          
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tuyến bán hàng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.ReminderTermsCode}
                  name={"ReminderTermsCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLReminderTermsCode}
                  disabled={true}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên khách hàng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={customer.Name}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm định khoản KH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerPostingGroup}
                  name={"CustomerPostingGroup"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerPostingGroup}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đối tượng thuế VAT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.VATBusPostingGroup}
                  name={"VATBusPostingGroup"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATBusinessPostingGroup}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm giá bán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerPriceGroup}
                  name={"CustomerPriceGroup"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerPriceGroup}
                  disabled={true}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Address"
                  name="Address"
                  value={customer.Address}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỉnh thành" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PostCode}
                  name={"PostCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPostCode}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SĐT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNo"
                  name="PhoneNo"
                  value={customer.PhoneNo}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="E-Mail" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="EMail"
                  name="EMail"
                  value={customer.EMail}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Sinh nhật" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BirthDate"
                  name="BirthDate"
                  type="date"
                  value={moment(customer.BirthDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên đơn vị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name2"
                  name="Name2"
                  value={customer.Name2}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân loại KH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerTemplateCode}
                  name={"CustomerTemplateCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerTemplateCode}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã số thuế" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATRegistrationNo"
                  name="VATRegistrationNo"
                  value={customer.VATRegistrationNo}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Có hóa đơn VAT" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={customer.BaseOn}
                />
              </div>
            </InputContainer>            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="PT thanh toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PaymentMethodCode}
                  name={"PaymentMethodCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPaymentMethodCode}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Kỳ hạn thanh toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PaymentTermsCode}
                  name={"PaymentTermsCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPaymentTermsCode}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Cộng giá bán(%)" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BudgetedAmount"
                  name="BudgetedAmount"
                  type="number"
                  value={customer.BudgetedAmount}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.LocationCode}
                  name={"LocationCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLLocationCode}
                  disabled={true}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.SalespersonCode}
                  name={"SalespersonCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSalespersonCode}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên tìm kiếm" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="SearchName"
                  name="SearchName"
                  value={customer.SearchName}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã barcode" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No2"
                  name="No2"
                  value={customer.No2}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khách vãng lai" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={customer.Priority}
                />
              </div>
            </InputContainer>             */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tọa độ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LongitudeLatitude"
                  name="LongitudeLatitude"
                  value={customer.Longitude +" , "+customer.Latitude}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>         
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hình ảnh" />
              </div>              
              {AccessData.IsDBNULL(customer.Picture,"") !== "" ?
                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md py-1 px-1 text-blue-600">
                  <IoMdImages size={20} title="Click để mở hình" color="#07008a" className="cursor-pointer my-auto" onClick={()=>{OpenImage(customer.Picture);}}/>
                </div>
                :
                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md h-7"></div>
              }              
            </InputContainer>

            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tài Khoản" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OurAccountNo"
                  name="OurAccountNo"
                  value={customer.OurAccountNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hạn Mức Nợ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PmtDiscountAmount"
                  name="PmtDiscountAmount"
                  type="number"
                  value={customer.PmtDiscountAmount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tính Hậu Mãi" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.AllowCampaign}
                  onChange={() => handleCheckbox("AllowCampaign")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tính KM" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.AllowLineDisc}
                  onChange={() => handleCheckbox("AllowLineDisc")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân loại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.RebateCode}
                  name={"RebateCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLRebateCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="KH Mặc định" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.Reserve}
                  onChange={() => handleCheckbox("Reserve")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khóa" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default UpdateCustomerRequire;
