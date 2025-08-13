import moment from "moment";
import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
  
} from "../../Common";


function UpdateProcessStep({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  listDef,
  mainNo,
  mainVersion,
  UserID,
  setNotic,
  itemSelect,
  
}) {
  const [tbitem, setItem] = useState(itemSelect);
  const [isLoading, setIsLoading] = useState(false);
  // const [itemNoSeries, setItemNoSeries] = useState();
  // const [NoSeries, setNoSeries] = useState([]);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  

  // const handleSelectNo = (value) => {
  // setItem((pre) => ({
  //   ...pre,
  //   No: NoSeries[value].Code,
  //   LocationCode: NoSeries[value].LocationCode,
  //   ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
  //   SourceCode: NoSeries[value].SourceCode,
  // }));
  // };

  const handleClear = () => {
    setItem(itemSelect);
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    let CheckResult = listDef.filter((item) => {
      return parseInt(item.OrderNumber) === parseInt(tbitem.OrderNumber) && item.ProcessNo===mainNo &&parseInt(item.RowID)!==parseInt(tbitem.RowID)
    });
    if (CheckResult.length > 0) {
      result = "Error";
      message += "Bước " + tbitem.OrderNumber +  " đã tồn tại trong loại yêu cầu "+mainNo+" phiên bản "+mainVersion+" !!!.\r\n";
    }
    if (tbitem.Description.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mô tả!!!.\r\n";

    }
    if (!moment(tbitem.PostingDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng thời gian biểu quyết!!!.\r\n";
    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    //Chck validation
    
   else {
      let strSql = "UPDATE [ProcessStep] SET ";
      //strSql += "[OptionCode] = N'" + AccessData.IsDBNULL(tbitem.OptionCode,"" )+ "',";
      strSql += "[OrderNumber] = " + AccessData.IsDBNULL(tbitem.OrderNumber,"" )+ ",";
      strSql += "[Description] = N'" + AccessData.IsDBNULL(tbitem.Description,"" )+ "',";
      strSql += "[PostingDate] = N'" + AccessData.IsDBNULL(moment(tbitem.PostingDate).format("yyyy-MM-DD HH:mm"),"" )+ "',";
      strSql += "[LastDateModified] = N'" + AccessData.IsDBNULL(moment(new Date()).format("yyyy-MM-DD HH:mm"),"" )+ "',";
      strSql += "[LastUserModified] = N'" + AccessData.IsDBNULL(UserID,"" )+ "'";
      //strSql += "[LoginID] = N'" + AccessData.IsDBNULL(tbitem.LoginID,"" )+ "'";
      strSql += " WHERE [RowID] = " + tbitem.RowID;

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page,mainNo,mainVersion);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thành công!!!`,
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
    setIsLoading(false);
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
          opens="update-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="update-sales-order-line-001-shop"
          title="Chỉnh sửa bước quy trình"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phương án biểu quyết:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OptionCode"
                  name="OptionCode"
                  value={tbitem.OptionCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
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

export default UpdateProcessStep;
