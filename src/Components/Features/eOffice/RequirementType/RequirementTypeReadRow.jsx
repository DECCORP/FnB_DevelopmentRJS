import Modal from "../../Common/Modal";
import * as Icons from "react-icons/bs";
import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import Input from "../../Common/Input";
import { SelectList } from "../../Common";
import { useState,useEffect } from "react";
import Loading from "../../Common/Loading";
function RequirementTypeReadRow({ initRequirementType, idsql, pwsql }) {
  const [tbRequirementType, setTBRequirementType] = useState(initRequirementType);
  const [isLoading, setIsLoading] = useState(false);
 
  useEffect(() => {
    setTBRequirementType(initRequirementType);
  }, [initRequirementType?.RowID]);
  // useEffect(() => {
  //   //setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, strSQLStructureCode)
  //     .then((h) => {
  //       let p = h.value[0];
  //       if (p) {
  //         const ListData = p.map((item, index) => {
  //           if (item.Code === tbProcessGroup.StructureCode) {
  //             setItemStructureCode(index);
  //           }
  //           return {
  //             label: item.Code + " " + item.Description,
  //             value: item.Code,
  //             ...item,
  //           };
  //         });
  //         setStructureList(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       //setIsLoading(false);
  //     });
  // }, [idsql, pwsql,tbProcessGroup.RowID]);
  // const handleSelect = (name, value) => {
  //   setTBProcessGroup((pre) => ({
  //     ...pre,
  //     [name]: value,
  //   }));
  // };
  // const handleSelectStrucCode = (value) => {
  //   setItemStructureCode(value);
  //   setTBProcessGroup((pre) => ({
  //     ...pre,
  //     StructureCode: StructureList[value].Code,
  //     //Name:NoSeries[value].Description,
  //     Volume:StructureList[value].Volume,
  //   }));
  // };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBRequirementType((prev) => ({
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
                <Label name="Mã yêu cầu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No"
                  name="No"
                  value={tbRequirementType.No}
                  readOnly
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên yêu cầu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbRequirementType.Name}
                  readOnly
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm quy trình:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="ProcessGroupNo"
                  value={tbRequirementType.ProcessGroupNo}
                  //onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  //strSQL={strSQLProcessGroup}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phiên bản:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Version"
                  name="Version"
                  value={tbRequirementType.Version}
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
                  value={tbRequirementType.LoginID}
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
                  name="PostingDate"
                  type="datetime-local"
                  value={tbRequirementType.PostingDate}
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
                  value={tbRequirementType.LastUserModified}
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
                  name="LastDateModified"
                  type="datetime-local"
                  value={tbRequirementType.PostingDate}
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

export default RequirementTypeReadRow;
