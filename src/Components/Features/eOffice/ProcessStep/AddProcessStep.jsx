import { useState,useEffect } from "react";
import * as IconsFa from "react-icons/fa6";
import AccessData from "../../../../AccessData/AccessData";
import InputContainer from "../../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
  
} from "../../../Common";
import { GetMaxVersion } from "../../../../SQLQueries/ProcessStepQueries";
import moment from "moment";

function AddProcessStep({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  //mainResponsibilityCenter,
  mainNo,
  mainVersion,
  UserID,
  setNotic,
  listDef
}) {
  //let MaxOrderNumber;
  // useEffect(() => {
  //   setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, GetMaxVersion(mainNo,mainVersion))
  //     .then((h) => {
  //       MaxOrderNumber = h.value[0][0].MaxOrderNumber
        
  //       // setItem((pre) => ({
  //       //   ...pre,
  //       //   OrderNumber: MaxOrderNumber
  //       //   //StructureName: NoSeries[value].Description,
  //       //   //Volume:StructureList[value].Volume
  //       // }));
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [idsql,pwsql]);
  
  const initState = {
    // Initialize temp variable
    ProcessNo: mainNo,
    Version: mainVersion,
    Description:"",
    OrderNumber:1,
    PostingDate: moment(new Date()).format("yyyy-MM-DD HH:mm"),
    LastDateModified: moment(new Date()).format("yyyy-MM-DD HH:mm"),
    LastUserModified: UserID,
    LoginID: UserID,
  };
  const [tbitem, setItem] = useState(initState);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    //setIsLoading(true);
    try {
      const h = await AccessData.GetDataTable(idsql, pwsql, GetMaxVersion(mainNo, mainVersion));
      const MaxOrderNumber = h.value[0][0].MaxOrderNumber;

      setItem((pre) => ({
        ...pre,
        OrderNumber: MaxOrderNumber+1,
        // StructureName: NoSeries[value].Description,
        // Volume: StructureList[value].Volume,
      }));
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };
  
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
    setItem(initState);
    fetchData()
    //fetchData()
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    let CheckResult = listDef.filter((item) => {
      return parseInt(item.OrderNumber) === parseInt(tbitem.OrderNumber) && item.ProcessNo===mainNo && item.Version===mainVersion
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
    //validate
    else {
      let strcolin =
        "[ProcessNo],[No],[Description],[Version],[OrderNumber],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "ProcessStep",
        strcolin
      );

      if (H) {
        // let checkValueEntry = await AccessData.GetDataTable(idsql, pwsql, GetMaxVersion(mainNo,mainVersion));
        // let MaxOrderNumber=checkValueEntry.value[0][0].MaxLineNo
        // if(MaxOrderNumber!=0||checkValueEntry.value[0].length>0)
        //   {
        //     MaxOrderNumber+=1;
        //   }
        
        let so = await AccessData.GenerateOrderNo(idsql, pwsql, 'ProcessStep', '');            
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0No0_", AccessData.IsDBNULL(so,""));
        strSql = strSql.replaceAll("_0Version0_", AccessData.IsDBNULL(mainVersion,""));
        strSql = strSql.replaceAll("_0ProcessNo0_", AccessData.IsDBNULL(mainNo,""));
        strSql = strSql.replaceAll("_0Description0_", AccessData.IsDBNULL(tbitem.Description,""));
        strSql = strSql.replaceAll("_0OrderNumber0_", AccessData.IsDBNULL(tbitem.OrderNumber,""));
        strSql = strSql.replaceAll("_0PostingDate0_",  moment(tbitem.PostingDate).format("yyyy-MM-DD HH:mm"));
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          moment(tbitem.LastDateModified).format("yyyy-MM-DD HH:mm")
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          tbitem.LastUserModified
        );
        strSql = strSql.replaceAll("_0LoginID0_", tbitem.LoginID);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListItem(Page, mainNo,mainVersion);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới thành công!!!`,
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
          opens="add-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="add-sales-order-line-001-shop"
          title="Thêm mới bước quy trình duyệt"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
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
            {/* <InputContainer>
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
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default AddProcessStep;
