import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input } from "../../Common";
import moment from "moment";
import { useAppContext } from "../../../Context/AppProvider";

function AddJobTitle({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  userID,
}) {
  const { setNotic } = useAppContext();
  const initState = {
    Code: "",
    Name: "",
    Description: "",
  };
  const [item, setItem] = useState(initState);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setItem(initState);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (!item.Code.trim()) {
      setNotic({
        result: "error",
        message: "Vui lòng nhập mã chức vụ",
      });
      setIsLoading(false);
      return;
    } else {
      let strcolin =
        "[Code], [Name], [Description], [Last Date Modified], [Last User Modified], [Login ID]";

      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Job Title",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0Code0_", item.Code);
        strSql = strSql.replaceAll("_0Name0_", item.Name);
        strSql = strSql.replaceAll("_0Description0_", item.Description);
        strSql = strSql.replaceAll(
          "_0Last Date Modified0_",
          moment(new Date()).format("yyyy-MM-DD HH:mm:ss")
        );
        strSql = strSql.replaceAll("_0Last User Modified0_", "");
        strSql = strSql.replaceAll("_0Login ID0_", userID);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: "Thêm mới chức vụ thành công!!!",
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-dios-jobtitle"
        ></Modal.Open>
        <Modal.Body
          name="add-dios-jobtitle"
          title="Thêm mới chức vụ"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={item.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên" />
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
      {isLoading && <Loading />}
    </>
  );
}

export default AddJobTitle;
