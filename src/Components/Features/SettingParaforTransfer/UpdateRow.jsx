import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { strSQLDebitCredit, strSQLSourceAccount } from "../../../SQLQueries/SettingParaforTransferQueries";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";

function UpdateRow({
  idsql,
  pwsql,
  initSetting,
  GetListDef,
  listDef,
  ResetValueColumn,
  PageF
}) {
  const [tbSetting, setTBSetting] = useState(initSetting);
  const {setLoading,setNotic} = useAppContext();
  // const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBSetting(initSetting);
  }, [initSetting?.RowID]);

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
        return item.DebitCredit === tbSetting.DebitCredit && item.SourceAccount === tbSetting.SourceAccount && item.TargetAccount === tbSetting.TargetAccount && item.RowID !== tbSetting.RowID;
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
    } else {
      let strSql = " UPDATE [Setting Para_ for Transfer] set [Debit_Credit] = " + AccessData.IsDBNULL(tbSetting.DebitCredit, 0) + ",[Source Account] = N'" + AccessData.IsDBNULL(tbSetting.SourceAccount, "") + "',[Target Account]=N'" + AccessData.IsDBNULL(tbSetting.TargetAccount, "") + "', [Description] = N'" + AccessData.IsDBNULL(tbSetting.Description, "") + "'";
       strSql += " WHERE [RowID] = " + tbSetting.RowID;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbSetting.DebitCredit} - ${tbSetting.Description} thành công!!!`,
        });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setLoading(false);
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
          //closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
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
                  onChange={()=>handleSelect}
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
                <Label name="TK Kết chuyển:" required/>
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
                <Label name="TK đến" required/>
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

export default UpdateRow;
