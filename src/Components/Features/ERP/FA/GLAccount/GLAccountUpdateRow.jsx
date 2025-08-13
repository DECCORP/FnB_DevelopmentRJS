import { useEffect, useState } from "react";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import SelectList from "../../../../Common/SelectList";
import Checkbox from "../../../../Common/Checkbox";

import {
  strSQLAccount,
  strSQLTotalling,
  strSQLDebitCredit,
  strSQLAssset,
  strSQLProfit,
} from "../../../../../SQLQueries/ERP/FA/GLAccountQueries";
import { RiEdit2Line } from "react-icons/ri";

function GLAccountUpdateRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
}) {
  //const [report, setReport] = useState({});
  const [glAccount, setGlAccount] = useState(itemSelect);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGlAccount((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    if (name === "Totaling") {
      setGlAccount((pre) => ({
        ...pre,
        [name]: value.toString().replace(/,/g, "|"),
      }));
    } else {
      setGlAccount((pre) => ({
        ...pre,
        [name]: value,
      }));
    }
  };
  // console.log( typeof tbCompany.CountryCode)
  const handleCheckbox = (name) => {
    setGlAccount((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClear = () => {
    setGlAccount(itemSelect);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server (if changed)
      3. Save data
    */
    setLoading(true);

    //validate
    if (!glAccount.Name?.trim()) {
      setNotic({
        result: "error",
        message: "Tên không được để trống",
      });
      setLoading(false);
      return;
    }
    let strSQL = `update [G_L Account] set [Name]=N'${
      glAccount.Name
    }',[Account Type]=${
      glAccount.AccountType
    },[Totaling]=N'${glAccount.Totaling.toString().replace(/,/g, "|")}',
[Indentation]=${glAccount.Indentation},[Direct Posting]=${
      glAccount.DirectPosting
    },[Blocked]=${glAccount.Blocked},[Debit_Credit]=${glAccount.DebitCredit},
[Asset]=N'${glAccount.Asset}',[Invoice compulsory]=${
      glAccount.Invoicecompulsory
    },[Profit]=N'${glAccount.Profit}',[Capital]=N'${glAccount.Capital}' where [RowID]=${itemSelect.RowID}`;

    const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setLoading(false);
      setNotic({
        result: "success",
        message: `Cập nhật thông tin ${glAccount.No} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setLoading(false);
    }
  };

  // const handleUpFile = (fileObj) => {
  //   setReport((pre) => ({
  //     ...pre,
  //     MainDocument: fileObj.name,
  //   }));
  //   setFileUpload([fileObj]);
  // };

  useEffect(() => {
    setGlAccount(itemSelect);
  }, [itemSelect?.RowID]);

  return (
    <Modal>
      <Modal.Open
        className="divbutonH bg-orange-300 hover:bg-orange-400"
        title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
        opens="update-report"
      ></Modal.Open>
      <Modal.Body
        name="update-report"
        title="Tài khoản sổ cái"
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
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
                value={glAccount.Totaling ? glAccount.Totaling.split("|") : []}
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
  );
}

export default GLAccountUpdateRow;
