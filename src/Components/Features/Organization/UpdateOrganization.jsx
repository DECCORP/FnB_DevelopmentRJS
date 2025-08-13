import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input } from "../../Common";
import moment from "moment";

function UpdateOrganization({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  setNotic,
  userID,
}) {
  const [item, setItem] = useState(itemSelect);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setItem(itemSelect);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = `UPDATE [Organization] set 
        [OrganizationName] = N'${item.OrganizationName}',
        [Address] = N'${item.Address}',
        [Taxno] = N'${item.Taxno}',
        [PhoneNumber] = N'${item.PhoneNumber}',
        [Fax] = N'${item.Fax}',
        [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
        [LastUserModified] = '${userID}'
        WHERE [RowID] = ${item.RowID};`;

    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setIsLoading(false);
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật thông tin Chi, Đảng bộ ${item.OrganizationCode} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        // message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        message: "Đã xảy ra lỗi! Vui lòng thử lại!",
      });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setItem(itemSelect);
  }, [itemSelect?.RowID]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-organization"
        ></Modal.Open>
        <Modal.Body
          name="edit-organization"
          title="Chỉnh sửa thông tin Chi, Đảng bộ"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Label
                  name={item.OrganizationCode}
                  className="text-red-500 font-bold"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OrganizationName"
                  name="OrganizationName"
                  value={item.OrganizationName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Address"
                  name="Address"
                  value={item.Address}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tax" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Taxno"
                  name="Taxno"
                  value={item.Taxno}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số điện thoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={item.PhoneNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số fax" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Fax"
                  name="Fax"
                  value={item.Fax}
                  onChange={handleChange}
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

export default UpdateOrganization;
