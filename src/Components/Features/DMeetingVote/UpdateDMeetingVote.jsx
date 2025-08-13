import { useEffect, useState } from "react";
import moment from "moment";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, SelectList ,Checkbox} from "../../Common";
import {
  
  strSQLDocumentNo,
  strSQLCheckDMeetingVotingDetail
} from "../../../SQLQueries/DMeetingVotingDetailQueries";

function UpdateDMeetingVote({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  // ResponsibilityCenter,
  // Location,
  // SourceCode,
  setNotic,
  UserID,
  docNo
}) {
  const [tbDMeetingVote, setTBDMeetingVote] = useState(itemSelect);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);
  const [checkUpdateVersion, setCheckUpdateVersion] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };
  const handleCheckbox2 = () => {
    setCheckUpdateVersion((pre) => (pre === 1 ? 0 : 1));
  };
  const handleSelect = (name, value) => {
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  // const handleSelectSelltoCustomerNo = (value) => {
  //   const customer = listSelltoCustomer[value];
  //   setItemCustomer(value);
  //   setItem((pre) => ({
  //     ...pre,
  //     SelltoCustomerNo: customer.Code,
  //     SelltoCustomerName: customer.Description,
  //     ShiptoAddress: customer.Address,
  //     BilltoCustomerNo: customer.Code,
  //     CurrencyCode: customer.CurrencyCode,
  //   }));
  // };

  const handleClear = () => {
    setTBDMeetingVote(itemSelect);
    //setItemCustomer(itemSelect.SelltoCustomerNo);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    let message = "";
    let result = "";
    
    let checkValueEntry = await AccessData.GetDataTable(
      idsql,
      pwsql,
      strSQLCheckDMeetingVotingDetail(itemSelect.DocumentNo,itemSelect.Code)
    );
    if (checkValueEntry.value[0].length > 0&& parseInt(checkUpdateVersion)===0) {
      result = "error";
      message += `Cuộc biểu quyết ${itemSelect.Code} đã có người bình chọn nên không chỉnh sửa!!!.\r\n`;
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return

    }
    if (AccessData.CheckValidString(tbDMeetingVote.Code) !== true) {
      result = "Error";
      message += "Mã biểu quyết " + tbDMeetingVote.Code + " không đúng!!!.\r\n";
    }
    if(!tbDMeetingVote.DocumentNo&&!docNo){
      result = "Error";
      message += "Bạn chưa chọn mã cuộc họp!!!.\r\n";
    }
    if (tbDMeetingVote.Name.trim().length<1) {
      result = "Error";
      message += "Tên, nội dung, tiêu đề biểu quyết chưa nhập!!!.\r\n";
    }
    if (!moment(tbDMeetingVote.FinishDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng thời gian biểu quyết!!!.\r\n";
    }

    if (
      moment(tbDMeetingVote.FinishDate).format("yyyy-MM-DD HH:mm") <= moment(new Date()).format("yyyy-MM-DD HH:mm")
    ) {
      result = "Error";
      message += "Thời gian biểu quyết không được nhỏ hơn hoặc bằng ngày hiện tại!!!.\r\n";
    }
    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    }
    else
    {
      let strSql = `UPDATE [DMeetingVote] set 
        ${parseInt(checkUpdateVersion)===0?`
          [DocumentNo] = N'${AccessData.IsDBNULL(docNo?docNo:tbDMeetingVote.DocumentNo,"" )}',
          [Name] = N'${AccessData.IsDBNULL(tbDMeetingVote.Name,"" )}',
          [Multiple] = N'${AccessData.IsDBNULL(tbDMeetingVote.Multiple,"" )}',
          [FinishDate] = N'${AccessData.IsDBNULL(moment(tbDMeetingVote.FinishDate).format("yyyy-MM-DD HH:mm"),"" )}',
          [LastDateModified] = N'${AccessData.IsDBNULL(moment(new Date()).format("yyyy-MM-DD HH:mm"),"" )}',
          [LastUserModified] = N'${AccessData.IsDBNULL(UserID,"" )}'
        `:`[Complete] = 1,[Status] = 100`}
        WHERE [RowID] = ${tbDMeetingVote.RowID};
      `;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: checkUpdateVersion===0?`Bạn đã cập nhật thành công!!!`:`Bạn đã khóa cuộc bình chọn thành công!!!`,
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

  // useEffect(() => {
  //   setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, strSQLSelltoCustomerNo)
  //     .then((h) => {
  //       let p = h.value[0];
  //       if (p) {
  //         const ListData = p.map((item) => ({
  //           label: item.Code + " " + item.Description,
  //           value: item.Code,
  //           ...item,
  //         }));
  //         setListSelltoCustomer(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [idsql, pwsql]);

  // useEffect(() => {
  //   setItem(itemSelect);
  //   const index = listSelltoCustomer.findIndex((item) => {
  //     return item.value === itemSelect.SelltoCustomerNo;
  //   });
  //   setItemCustomer(index !== -1 ? index : null);
  // }, [itemSelect?.RowID]);
  useEffect(() => {
    setTBDMeetingVote(itemSelect);
  }, [itemSelect?.RowID]);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa cuộc biểu quyết" />}
          opens="edit-sales-order-header-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="edit-sales-order-header-001-shop"
          title="Chỉnh sửa cuộc biểu quyết"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          {!docNo&&(
              <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Mã cuộc họp/hội nghị:" required />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <SelectList
                  name="DocumentNo"
                  value={tbDMeetingVote.DocumentNo}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDocumentNo}
                />
              </div>
            </InputContainer>
            )}
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDMeetingVote.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Tên, nội dung, tiêu đề biểu quyết:" required />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDMeetingVote.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Cho phép chọn nhiều phương án ?:" />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={tbDMeetingVote.Multiple}
                  onChange={() => handleCheckbox("Multiple")}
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
                  name="PostingDate"
                  type="datetime-local"
                  value={tbDMeetingVote.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Thời hạn biểu quyết:" />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="FinishDate"
                  type="datetime-local"
                  name="FinishDate"
                  value={tbDMeetingVote.FinishDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Khóa cuộc biểu quyết:" />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={checkUpdateVersion}
                  onChange={handleCheckbox2}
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
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null} */}
    </>
  );
}

export default UpdateDMeetingVote;
