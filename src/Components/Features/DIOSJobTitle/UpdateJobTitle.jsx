import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input } from "../../Common";
import moment from "moment";
import { useAppContext } from "../../../Context/AppProvider";

function UpdateJobTitle({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  userID,
}) {
  const { setNotic, setLoading } = useAppContext();
  const [item, setItem] = useState(itemSelect);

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
    setLoading(true);
    let strSql = `UPDATE [Job Title] set 
        [Name] = N'${ item.Name}',
        [Description] = N'${ item.Description}',
        [Last Date Modified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
        [Last User Modified] = '${ userID}'
        WHERE [RowID] = ${item.RowID};`;

    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setLoading(false);
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật thông tin chức vụ thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setLoading(false);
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
          opens="edit-dios-jobtitle"
        ></Modal.Open>
        <Modal.Body
          name="edit-dios-jobtitle"
          title="Chỉnh sửa thông tin chức vụ"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã chức vụ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Label
                  name={itemSelect.Code}
                  className="text-red-500 font-semibold"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên chức vụ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={item.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn giải, ghi chú" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={item.Description}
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

export default UpdateJobTitle;
