import { useEffect, useState } from "react";
import * as Icons from "react-icons/bs";
//import moment from "moment";
//import { Select } from "antd";
//import * as IconsRi from "react-icons/ri";
//import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, SelectList ,Checkbox} from "../../Common";
import {
  // strSQLBilltoCustomerNo,
  // strSQLCurrencyCode,
  // strSQLNo,
  // strSQLSelltoCustomerNo,
  // strSQLShiptoPostCode,
  strSQLDocumentNo,
} from "../../../SQLQueries/DMeetingVotingDetailQueries";

function ReadDMeetingVote({
  idsql,
  pwsql,
  itemSelect,
}) {
  const [tbDMeetingVote, setTBDMeetingVote] = useState(itemSelect);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);
  const [isLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  useEffect(() => {
    setTBDMeetingVote(itemSelect);
  }, [itemSelect?.RowID]);
  return (
    <>
     <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" title="Xem thông tin cuộc biểu quyết"/>}
          opens="read-sales-order-header-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="read-sales-order-header-001-shop"
          title={`Xem thông tin cuộc biểu quyết ${tbDMeetingVote.Code}`}
          closeBtn
          // titleBtn="Cập nhật"
          // typeBtn="update"
          // handleSubmit={handleSubmit}
          // handleClear={handleClear}
        >
          <div className="items-center justify-center w-[700px] max-[500px]:w-full flex flex-wrap pr-2">
          {/* <InputContainer type='detail3'>
              <div className="w-3/5 pl-2">
                <Label name="Mã cuộc họp/hội nghị:" required />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <SelectList
                  name="DocumentNo"
                  value={tbDMeetingVote.DocumentNo}
                  //onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDocumentNo}
                  disabled
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer type='detail3'>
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
            <InputContainer type='detail3'>
              <div className="w-2/6 max-[500px]:w-full">
                <Label name="Tên, nội dung, tiêu đề biểu quyết:" />
              </div>
              <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDMeetingVote.Name}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer type='detail3'>
              <div className="w-2/6 max-[500px]:w-full pl-2">
                <Label name="Cho phép chọn nhiều phương án ?:" />
              </div>
              <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={tbDMeetingVote.Multiple}
                  //onChange={() => handleCheckbox("Multiple")}
                />
              </div>
            </InputContainer>
            <InputContainer type='detail3'>
              <div className="w-2/6 max-[500px]:w-full pl-2">
                <Label name="Ngày tạo:" />
              </div>
              <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="datetime-local"
                  value={tbDMeetingVote.PostingDate}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer type='detail3'>
              <div className="w-2/6 max-[500px]:w-full pl-2">
                <Label name="Thời hạn biểu quyết:" />
              </div>
              <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="FinishDate"
                  type="datetime-local"
                  name="FinishDate"
                  value={tbDMeetingVote.FinishDate}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default ReadDMeetingVote;
