import moment from "moment";
import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
  
} from "../../Common";

import { strSQLCheckInDMeetingVotingDetail } from "../../../SQLQueries/DMeetingVotingDetailQueries";

function UpdateDMeetingVoteOption({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  listDef,
  mainNo,
  mainCode,
  setNotic,
  itemSelect,
  UserID,
  
}) {
  const [tbitem, setItem] = useState(itemSelect);
  const [isLoading, setIsLoading] = useState(false);
  // const [itemNoSeries, setItemNoSeries] = useState();
  // const [NoSeries, setNoSeries] = useState([]);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  

  // const handleSelectNo = (value) => {
  // setItem((pre) => ({
  //   ...pre,
  //   No: NoSeries[value].Code,
  //   LocationCode: NoSeries[value].LocationCode,
  //   ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
  //   SourceCode: NoSeries[value].SourceCode,
  // }));
  // };

  const handleClear = () => {
    setItem(itemSelect);
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    let checkValueEntry = await AccessData.GetDataTable(
      idsql,
      pwsql,
      strSQLCheckInDMeetingVotingDetail(mainNo,mainCode,itemSelect.OptionCode)
    );
    if (checkValueEntry.value[0].length > 0) {
      result = "error";
      message += `Phương án biểu quyết ${itemSelect.OptionCode} đã có người bình chọn nên không chỉnh sửa!!!.\r\n`;
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return

    }
    else{
      
      if (tbitem.OptionName.trim().length < 1) {
        result = "Error";
        message += "Nội dung phương án biểu quyết chưa nhập!!!.\r\n";
  
      }
      if (!moment(tbitem.PostingDate).isValid()) {
        result = "Error";
        message += "Lỗi định dạng thời gian biểu quyết!!!.\r\n";
      }
    }
    
    
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    //Chck validation
    
   else {
      let strSql = `UPDATE DMeetingVoteOption SET 
        [OptionName] = N'${AccessData.IsDBNULL(tbitem.OptionName,"" )}',
        [LastDateModified] = N'${AccessData.IsDBNULL(moment(new Date()).format("yyyy-MM-DD HH:mm"),"" )}',
        [LastUserModified] = N'${AccessData.IsDBNULL(UserID,"" )}'
        WHERE [RowID] = ${tbitem.RowID};`;

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page, mainNo,mainCode);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thành công!!!`,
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
    setIsLoading(false);
  };

  useEffect(() => {
    setItem(itemSelect);
  }, [itemSelect?.RowID]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa phương án biểu quyết"/>}
          opens="update-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="update-sales-order-line-001-shop"
          title="Chỉnh sửa phương án biểu quyết"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phương án biểu quyết:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OptionCode"
                  name="OptionCode"
                  value={tbitem.OptionCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Nội dung phương án biểu quyết:" required />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="OptionName"
                  name="OptionName"
                  value={tbitem.OptionName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  type="datetime-local"
                  name="PostingDate"
                  value={tbitem.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default UpdateDMeetingVoteOption;
