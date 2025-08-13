import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import SelectList from "../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import { strSQLDebitCredit, strSQLSourceAccount } from "../../../SQLQueries/SettingParaforTransferQueries";
import AccessData from "../../../AccessData/AccessData";
import { FaPlus } from "react-icons/fa";
import { useAppContext } from "../../../Context/AppProvider";

function AddNewRow({
  idsql,
  pwsql,
  initSetting,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbSetting, setTBSetting] = useState(initSetting);

  const {setLoading,setNotic} = useAppContext();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBSetting((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBSetting((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClearCustomer = () => {
    setTBSetting(initSetting);
  };

  const handleSubmit = async () => {
    setLoading(true);
    let message = '';
    let result='';
    if (tbSetting.DebitCredit<0) {
      message+="Vui lòng chọn loại Nợ/Có.\r\n"
      result="error";
    }else if (tbSetting.SourceAccount === "" || !tbSetting.SourceAccount) {
      message+="Vui lòng chọn tài khoản kết chuyển.\r\n"
      result="error";
    }else if (tbSetting.TargetAccount === "" || !tbSetting.TargetAccount) {
      message+="Vui lòng chọn tài khoản đến.\r\n"
      result="error";
    }else if (tbSetting.TargetAccount === tbSetting.SourceAccount) {
      message+="Vui lòng chọn tài khoản kết chuyển và tài khoản đến khác nhau.\r\n"
      result="error";
    }else if (tbSetting.Description.lenght > 150) {
      message+="Bạn đã nhập diễn giải vượt quá 150 ký tự cho phép.\r\n"
      result="error";
    }else {
      let CheckResult = listDef.filter((item) => {
        return item.DebitCredit === tbSetting.DebitCredit && item.SourceAccount === tbSetting.SourceAccount && item.TargetAccount === tbSetting.TargetAccount;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Dữ liệu trùng đã tồn tại!!!.\r\n ";
      }
    }
    if(result!=="")
    {
      setLoading(false);
       setNotic({
        result: result,
        message: message
      });
      return
    }
    else {
      let strcolin = "[Debit_Credit],[Source Account],[Target Account],[Description]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Setting Para_ for Transfer",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Debit_Credit0_', AccessData.IsDBNULL(tbSetting.DebitCredit, 0));
        strSql = strSql.replaceAll('_0Source Account0_', AccessData.IsDBNULL(tbSetting.SourceAccount, ''));
        strSql = strSql.replaceAll('_0Target Account0_', AccessData.IsDBNULL(tbSetting.TargetAccount, ''));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbSetting.Description, ''));
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          setTBSetting(initSetting);
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbSetting.DebitCredit.toString()} - ${tbSetting.Description.toString()} thành công!!!`,
          });
          setLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "success",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setLoading(false);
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
          //closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nợ/Có:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbSetting.DebitCredit.toString()}
                  name="DebitCredit"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDebitCredit}
                  allowClear={false}
                  showSearch={false}

                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK kết chuyển:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbSetting.SourceAccount}
                  name="SourceAccount"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSourceAccount}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK đến:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbSetting.TargetAccount}
                  name="TargetAccount"
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSourceAccount}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn giải:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Description"
                  name="Description"
                  value={tbSetting.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddNewRow;
