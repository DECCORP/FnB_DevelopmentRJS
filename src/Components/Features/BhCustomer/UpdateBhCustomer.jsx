import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import {
  strSQLCustomerPostingGroup,
  strSQLPaymentMethodCode,
  strSQLPostCode,
  strSQLVATBusinessPostingGroup,
  strSQLReminderTermsCode,
  strSQLSalespersonCode,
  strSQLCustomerPriceGroup,
  strSQLCustomerTemplateCode,
  strSQLLocationCode,
  strSQLPaymentTermsCode,
} from "../../../SQLQueries/BHCustomerQueries";
import moment from "moment";
import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";

function UpdateBhCustomer({
  idsql,
  pwsql,
  initCustomer,
  GetListDef,
  ResetValueColumn,
  PageF,
  userID,
  setNotic,
}) {
  const [customer, setCustomer] = useState(initCustomer);
  const [isLoading, setIsLoading] = useState(false);
  // const [notic, setNotic] = useState(null);

  useEffect(() => {
    setCustomer(initCustomer);
  }, [initCustomer?.RowID]);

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

  const handleCheckbox = (name) => {
    setCustomer((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setCustomer(initCustomer);
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    //validate
    const phoneNumberPattern = /^[0-9()-]+$/;

    if (!phoneNumberPattern.test(customer.PhoneNo)) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Số điện thoại không hợp lệ",
      });
      return;
    } else if (
      !customer.ReminderTermsCode ||
      !customer.Name ||
      !customer.Address ||
      !customer.CustomerPostingGroup ||
      !customer.CustomerPriceGroup ||
      !customer.VATBusPostingGroup ||
      !customer.PostCode
    ) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Thông tin bắt buộc không được bỏ trống",
      });
      return;
    } else {
      let strSql = `UPDATE [Customer] set 
        [Reminder Terms Code] = N'${customer.ReminderTermsCode}',
        [Name] = N'${customer.Name}',
        [Name 2] = N'${customer.Name2}',
        [Customer Template Code] = N'${customer.CustomerTemplateCode}',
        [Customer Price Group] = N'${customer.CustomerPriceGroup}',
        [VAT Registration No_] = N'${customer.VATRegistrationNo}',
        [Base On] = N'${customer.BaseOn}',
        [Address] = N'${customer.Address}',
        [Post Code] = N'${customer.PostCode}',
        [Phone No_] = N'${customer.PhoneNo}',
        [E-Mail] = N'${customer.EMail}',
        [Birth Date] = N'${moment(customer.BirthDate).format("yyyy-MM-DD")}',
        [No_ 5] = N'${customer.No5}',
        [Payment Method Code] = N'${customer.PaymentMethodCode}',
        [Customer Posting Group] = N'${customer.CustomerPostingGroup}',
        [VAT Bus_ Posting Group] = N'${customer.VATBusPostingGroup}',
        [Payment Terms Code] = N'${customer.PaymentTermsCode}',
        [Budgeted Amount] = N'${customer.BudgetedAmount}',
        [Location Code] = N'${customer.LocationCode}',
        [Salesperson Code] = N'${customer.SalespersonCode}',
        [Search Name] = N'${customer.SearchName}',
        [No_ 2] = N'${customer.No2}',
        [Our Account No_] = N'${customer.OurAccountNo}',
        [Pmt Discount Amount] = N'${customer.PmtDiscountAmount}',
        [Allow Campaign] = N'${customer.AllowCampaign}',
        [Allow Line Disc_] = N'${customer.AllowLineDisc}',
        [Rebate Code] = N'${customer.RebateCode}',
        [Blocked] = N'${customer.Blocked}',
        [Last User Modified] = N'${userID}',
        [Last Date Modified] = N'${moment(new Date()).format("yyyy-MM-DD")}'
        WHERE [RowID] = ${customer.RowID};`;

      let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${customer.No} - ${customer.Name} thành công!!!`,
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
          opens="edit-bh-customer"
        />
        <Modal.Body
          name="edit-bh-customer"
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
                <Label name="Tuyến bán hàng" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.ReminderTermsCode}
                  name={"ReminderTermsCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLReminderTermsCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên khách hàng" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={customer.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm định khoản KH" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerPostingGroup}
                  name={"CustomerPostingGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đối tượng thuế VAT" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.VATBusPostingGroup}
                  name={"VATBusPostingGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATBusinessPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm giá bán" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerPriceGroup}
                  name={"CustomerPriceGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerPriceGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Address"
                  name="Address"
                  value={customer.Address}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỉnh thành" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PostCode}
                  name={"PostCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPostCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SĐT" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNo"
                  name="PhoneNo"
                  value={customer.PhoneNo}
                  onChange={handleChange}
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
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên đơn vị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name2"
                  name="Name2"
                  value={customer.Name2}
                  onChange={handleChange}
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
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerTemplateCode}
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
                  onChange={() => handleCheckbox("BaseOn")}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tiền hàng KH trả lại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Caution"
                  name="Caution"
                  type="number"
                  value={customer.Caution}
                  onChange={handleChange}
                  disabled
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã cũ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No5"
                  name="No5"
                  value={customer.No5}
                  onChange={handleChange}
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
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPaymentMethodCode}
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
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPaymentTermsCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="% Cộng giá bán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BudgetedAmount"
                  name="BudgetedAmount"
                  type="number"
                  value={customer.BudgetedAmount}
                  onChange={handleChange}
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
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLLocationCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.SalespersonCode}
                  name={"SalespersonCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSalespersonCode}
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
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã barcode" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No2"
                  name="No2"
                  value={customer.No2}
                  onChange={handleChange}
                />
              </div>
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
                  loading={setIsLoading}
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
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khách vãng lai" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={customer.Priority}
                  onChange={() => handleCheckbox("Priority")}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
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
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null} */}
    </>
  );
}

export default UpdateBhCustomer;
