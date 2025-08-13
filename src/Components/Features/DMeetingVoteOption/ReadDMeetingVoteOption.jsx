//import moment from "moment";
import * as Icons from "react-icons/bs";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, SelectList } from "../../Common";
import { useEffect, useState } from "react";
import { strSQLVoters } from "../../../SQLQueries/DMeetingVotingDetailQueries";
function ReadDMeetingVoteOption({ item, idsql, pwsql ,UserCheckIn}) {
  const [tbitem, setItem] = useState(item);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setItem(item);
  }, [item?.RowID]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  // const handleSelect = (name, value) => {
  //   setItem((pre) => ({
  //     ...pre,
  //     [name]: value,
  //   }));
  // };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" title="Xem thông tin phương án biểu quyết" />}
          opens="read-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="read-sales-order-line-001-shop"
          title={`Xem thông tin phương án biểu quyết ${tbitem.OptionCode}`}
          closeBtn
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phương án biểu quyết:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OptionCode"
                  name="OptionCode"
                  value={tbitem.OptionCode}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nội dung biểu quyết:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OptionName"
                  name="OptionName"
                  value={tbitem.OptionName}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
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
                  readOnly
                />
              </div>
            </InputContainer>
            {parseInt(UserCheckIn)===1&&(<InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Danh sách người bình chọn:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="voters"
                  value={tbitem.voters?tbitem.voters.split(","):[]}
                  //onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVoters}
                  mode="multiple"
                  disabled

                />
              </div>
            </InputContainer>)}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="% bình chọn:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Sum"
                  name="Sum"
                  value={(tbitem.Sum?(tbitem.Count/tbitem.Sum*100).toFixed(2):0) +"%"}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReadDMeetingVoteOption;
