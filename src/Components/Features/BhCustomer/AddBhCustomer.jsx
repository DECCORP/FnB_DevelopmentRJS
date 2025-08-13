import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";
import moment from "moment";
import SelectList from "../../Common/SelectList";
import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import {
  strSQLCustomerPostingGroup,
  strSQLCustomerPriceGroup,
  strSQLCustomerTemplateCode,
  strSQLLocationCode,
  strSQLPaymentMethodCode,
  strSQLPaymentTermsCode,
  strSQLPostCode,
  strSQLVATBusinessPostingGroup,
  strSQLReminderTermsCode,
  strSQLSalespersonCode,
} from "../../../SQLQueries/BHCustomerQueries";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import Checkbox from "../../Common/Checkbox";

function AddBhCustomer({
  idsql,
  pwsql,
  initCustomer,
  ResetValueColumn,
  GetListDef,
  PageF,
}) {
  const [customer, setCustomer] = useState(initCustomer);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);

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
      const no = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "Customer",
        "AND [Type] = 0"
      );

      let strcolin =
        "[Reminder Terms Code], [No_], [Name], [Name 2], [Customer Template Code], [Customer Price Group], [VAT Registration No_], [Base On], [Address], [Post Code], [Phone No_], [E-Mail], [Birth Date], [Caution], [No_ 5], [Payment Method Code], [Customer Posting Group], [VAT Bus_ Posting Group], [Payment Terms Code], [Budgeted Amount], [Location Code], [Salesperson Code], [Search Name], [No_ 2], [Our Account No_], [Pmt Discount Amount], [Allow Campaign], [Allow Line Disc_], [Rebate Code], [Reserve], [Priority], [Blocked], [Login ID], [Create Date], [Last User Modified], [Last Date Modified], [Status]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Customer",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll(
          "_0Reminder Terms Code0_",
          customer.ReminderTermsCode
        );
        strSql = strSql.replaceAll("_0No_0_", no);
        strSql = strSql.replaceAll("_0Name0_", customer.Name);
        strSql = strSql.replaceAll("_0Name 20_", customer.Name2);
        strSql = strSql.replaceAll(
          "_0Customer Template Code0_",
          customer.CustomerTemplateCode
        );
        strSql = strSql.replaceAll(
          "_0Customer Price Group0_",
          customer.CustomerPriceGroup
        );
        strSql = strSql.replaceAll(
          "_0VAT Registration No_0_",
          customer.VATRegistrationNo
        );
        strSql = strSql.replaceAll("_0Base On0_", customer.BaseOn);
        strSql = strSql.replaceAll("_0Address0_", customer.Address);
        strSql = strSql.replaceAll("_0Post Code0_", customer.PostCode);
        strSql = strSql.replaceAll("_0Phone No_0_", customer.PhoneNo);
        strSql = strSql.replaceAll("_0E-Mail0_", customer.EMail);
        strSql = strSql.replaceAll("_0Birth Date0_", customer.BirthDate);
        strSql = strSql.replaceAll("_0Caution0_", AccessData.IsDBNULL(customer.Caution, 0));
        strSql = strSql.replaceAll("_0No_ 50_", customer.No5);
        strSql = strSql.replaceAll(
          "_0Payment Method Code0_",
          customer.PaymentMethodCode
        );
        strSql = strSql.replaceAll(
          "_0Customer Posting Group0_",
          customer.CustomerPostingGroup
        );
        strSql = strSql.replaceAll(
          "_0VAT Bus_ Posting Group0_",
          customer.VATBusPostingGroup
        );
        strSql = strSql.replaceAll(
          "_0Payment Terms Code0_",
          customer.PaymentTermsCode
        );
        strSql = strSql.replaceAll(
          "_0Budgeted Amount0_",
          AccessData.IsDBNULL(customer.BudgetedAmount, 0)
        );
        strSql = strSql.replaceAll("_0Location Code0_", customer.LocationCode);
        strSql = strSql.replaceAll(
          "_0Salesperson Code0_",
          customer.SalespersonCode
        );
        strSql = strSql.replaceAll("_0Search Name0_", customer.SearchName);
        strSql = strSql.replaceAll("_0No_ 20_", customer.No2);
        strSql = strSql.replaceAll(
          "_0Our Account No_0_",
          customer.OurAccountNo
        );
        strSql = strSql.replaceAll(
          "_0Pmt Discount Amount0_",
          AccessData.IsDBNULL(customer.PmtDiscountAmount, 0)
        );
        strSql = strSql.replaceAll(
          "_0Allow Campaign0_",
          AccessData.IsDBNULL(customer.AllowCampaign, 0)
        );
        strSql = strSql.replaceAll(
          "_0Allow Line Disc_0_",
          customer.AllowLineDisc
        );
        strSql = strSql.replaceAll("_0Rebate Code0_", customer.RebateCode);
        strSql = strSql.replaceAll("_0Reserve0_", AccessData.IsDBNULL(customer.Reserve, 0));
        strSql = strSql.replaceAll("_0Priority0_", AccessData.IsDBNULL(customer.Priority, 0));
        strSql = strSql.replaceAll("_0Blocked0_",  AccessData.IsDBNULL(customer.Blocked, 0));
        strSql = strSql.replaceAll("_0Login ID0_", customer.LoginID);
        strSql = strSql.replaceAll("_0Create Date0_", customer.CreateDate);
        strSql = strSql.replaceAll(
          "_0Last User Modified0_",
          customer.LastUserModified
        );
        strSql = strSql.replaceAll(
          "_0Last Date Modified0_",
          customer.LastDateModified
        );
        strSql = strSql.replaceAll("_0Status0_", AccessData.IsDBNULL(customer.Status, 0));

        let pC = await AccessData.SetDatabase(idsql, idsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${no} - ${customer.Name} thành công!!!`,
          });
          handleClearCustomer();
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
          opens="add-bh-customer"
        ></Modal.Open>
        <Modal.Body
          name="add-bh-customer"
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
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}

export default AddBhCustomer;
