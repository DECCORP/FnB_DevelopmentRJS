import moment from "moment";
import * as Icons from "react-icons/bs";
import { Modal, Label, Input } from "../../Common";
import InputContainer from "../../Container/InputContainer";

function ReadDMeetingDocumentEntry({ item, statusDMeeting }) {
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-dmeeting-documententry"
        />
        <Modal.Body
          name="read-dmeeting-documententry"
          title="Thông tin văn bản, tài liệu"
          closeBtn
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Cuộc họp/hội nghị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Label
                  name={item.DocumentNo}
                  className="font-bold text-[#fc0b03]"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên file đính kèm" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AttachFile"
                  name="AttachFile"
                  value={item.AttachFile}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="date"
                  value={moment(item.PostingDate).format("yyyy-MM-DD")}
                  readOnly
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="UserID" name="UserID" value={item.UserID} readOnly />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Trạng thái" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Status"
                  name="Status"
                  value={statusDMeeting}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ghi chú nội dung" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={item.Description}
                  readOnly
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã loại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="CategoryCode"
                  name="CategoryCode"
                  value={item.CategoryCode}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày cập nhật" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastDateModified"
                  name="LastDateModified"
                  type="datetime-local"
                  value={item.LastDateModified}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người cập nhật" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastUserModified"
                  name="LastUserModified"
                  value={item.LastUserModified}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LoginID"
                  name="LoginID"
                  value={item.LoginID}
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

export default ReadDMeetingDocumentEntry;
