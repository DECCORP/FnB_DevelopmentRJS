import InputContainer from "../../../../Container/InputContainer";
// import * as IconsFa from "react-icons/fa6";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import {
  strSQLAccount,
  strSQLTotalling,
  strSQLDebitCredit,
  strSQLAssset,
  strSQLProfit,
} from "../../../../../SQLQueries/ERP/FA/GLAccountQueries";
import Checkbox from "../../../../Common/Checkbox";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";

function GLAccountAddNewRow({ ResetValueColumn, GetListDef, PageF, listDef }) {
  //const [customer, setCustomer] = useState(initCustomer);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const initGlAccount = {
    No: "",
    Name: "",
    AccountType: "0",
    Totaling: "",
    Indentation: 0,
    DirectPosting: 0,
    Blocked: 0,
    DebitCredit: "0",
    Asset: "",
    Invoicecompulsory: 0,
    Profit: "",
    Capital: "",
  };
  const [glAccount, setGlAccount] = useState(initGlAccount);
  // const trigger = async (name, value) => {
  //   let r = { ...item, [name]: value };
  //   switch (name) {
  //     case 'AccountType':
  //       r.Name = 'Hiep'
  //       break;
  //     default:
  //       throw new Error('Invalid name: ' + name)
  //   }
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGlAccount((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleSelect = async (name, value) => {
  // const check=await this.trigger(name, value)

  setGlAccount((pre) => ({
    ...pre,
    [name]: value,
  }));
  
  };
  const handleCheckbox = (name) => {
    setGlAccount((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClear = () => {
    setGlAccount(initGlAccount);
  };

  const handleSubmit = async () => {
    setLoading(true);

    let CheckResult = listDef.find((item) => {
      return item.No === glAccount.No;
    });
    if (CheckResult) {
      setNotic({
        result: "error",
        message: "Số đã tồn tại!",
      });
      setLoading(false);
      return;
    }
    else if (glAccount.No.length < 1) {
      setNotic({
        result: "error",
        message: "Số không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    else if (glAccount.Name.length < 1) {
      setNotic({
        result: "error",
        message: "Tên không được bỏ trống!",
      });
      setLoading(false);
      return;
    } else {
      let strcolin =
        "[No_],[Name],[Account Type],[Totaling],[Indentation],[Direct Posting],[Blocked],[Debit_Credit],[Asset],[Invoice compulsory],[Profit],[Capital]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        ["G_L Account"],
        [strcolin],
        [glAccount],
        [
          [
            "[Totaling]"
          ]
        ]
      );
      strSQL = strSQL.replaceAll(
        "0_0[Totaling]0_",
        AccessData.IsDBNULL(
          glAccount.Totaling.toString().replace(/,/g, "|"),
          ""
        )
      );

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: "Thêm mới thành công",
        });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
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
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No"
                  name="No"
                  value={glAccount.No}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={glAccount.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Tài Khoản:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={glAccount.AccountType}
                  name="AccountType"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLAccount}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  // defaultValue={tbDimension.DimensionCode?tbDimension.Totaling:[]}
                  value={glAccount.Totaling ? glAccount.Totaling : []}
                  name="Totaling"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //trigger={glAccount.DimensionCode}
                  strSQL={strSQLTotalling(glAccount.No)}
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
                  value={glAccount.Indentation}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ghi Sổ Trực Tiếp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md py-1">
                <Checkbox
                  value={glAccount.Indentation}
                  onChange={() => handleCheckbox("Indentation")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bị Khóa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md py-1">
                <Checkbox
                  value={glAccount.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nợ Có LT:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={glAccount.DebitCredit}
                  name="DebitCredit"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDebitCredit}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Tài Sản:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={glAccount.Asset}
                  name="Asset"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLAssset}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bắt buộc có hóa đơn:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md py-1">
                <Checkbox
                  value={glAccount.Invoicecompulsory}
                  onChange={() => handleCheckbox("Invoicecompulsory")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK KQ Kinh Doanh:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={glAccount.Profit}
                  name="Profit"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLProfit}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Vốn:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={glAccount.Capital}
                  name="Capital"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLAssset}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default GLAccountAddNewRow;
