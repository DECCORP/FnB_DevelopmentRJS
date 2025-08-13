import moment from "moment";
import * as Icons from "react-icons/bs";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, SelectList } from "../../Common";
import { useEffect, useState } from "react";
import { strSQLVoters } from "../../../SQLQueries/DMeetingVotingDetailQueries";
function ReadProcessStep({ item, idsql, pwsql }) {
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
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="read-sales-order-line-001-shop"
          title={`Xem thông tin bước quy trình ${tbitem.OrderNumber}`}
          closeBtn
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bước:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OrderNumber"
                  name="OrderNumber"
                  value={tbitem.OrderNumber}
                  onChange={handleChange}
                  type="number"
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mô tả:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={tbitem.Description}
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
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tạo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LoginID"
                  name="LoginID"
                  value={tbitem.LoginID}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày cập nhật:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastDateModified"
                  type="datetime-local"
                  name="LastDateModified"
                  value={tbitem.LastDateModified}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người cập nhật:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastUserModified"
                  name="LastUserModified"
                  value={tbitem.LastUserModified}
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

export default ReadProcessStep;
