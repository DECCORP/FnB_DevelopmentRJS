import Modal from "../../../Common/Modal";
import * as Icons from "react-icons/bs";
import InputContainer from "../../../Container/InputContainer";
import Label from "../../../Common/Label";
import Input from "../../../Common/Input";
import { useState,useEffect } from "react";
import Loading from "../../../Common/Loading";
function ProcessStepTypeReadRow({initProcessStepType, idsql, pwsql }) {
  const [tbProcessStepType, setTBProcessStepType] = useState(initProcessStepType);
  const [isLoading, setIsLoading] = useState(false);
 
  useEffect(() => {
    setTBProcessStepType(initProcessStepType);
  }, [initProcessStepType?.RowID]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBProcessStepType((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-row"
        />
        <Modal.Body
          name="read-row"
          title="Xem thông tin dữ liệu"
          closeBtn
        //   titleBtn="Cập nhật"
        //   typeBtn="update"
        //   handleSubmit={handleSubmit}
        //   handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Kiểu bước quy trình: " />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No"
                  name="N"
                  value={tbProcessStepType.No}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên kiểu bước quy trình: " />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbProcessStepType.Name}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tạo: " />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LoginID"
                  name="LoginID"
                  value={tbProcessStepType.LoginID}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo: " />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="datetime-local"
                  value={tbProcessStepType.PostingDate}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người cập nhật: " />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastUserModified"
                  name="LastUserModified"
                  value={tbProcessStepType.LastUserModified}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày cập nhật: " />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastDateModified"
                  name="LastDateModified"
                  type="datetime-local"
                  value={tbProcessStepType.LastDateModified}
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

export default ProcessStepTypeReadRow;
