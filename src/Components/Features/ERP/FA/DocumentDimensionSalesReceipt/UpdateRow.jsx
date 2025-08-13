import InputContainer from "../../../../Container/InputContainer";
import { RiEdit2Line } from "react-icons/ri";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";

import {
  strDimensionCode,
  strDimensionValueCode,
} from "../../../../../SQLQueries/ERP/FA/DocumentDimensionSalesReceiptQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function UpdateRow({
  ResetValueColumn,
  GetListItem,
  PageF,
  itemSelect,
  parentRow,
  docNo,
  lineNo,
  amount
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
  } = location.state.params.tb[0];

  const [tbDocumentDimensionSalesReceipt, setTBDocumentDimensionSalesReceipt] = useState(itemSelect);
  //console.log(strAccountNo(resOrder, srcOrder));
  useEffect(() => {
    setTBDocumentDimensionSalesReceipt(itemSelect);

  }, [itemSelect?.RowID]);

  // const fetchLine = async () => {
  //   //setIsLoading(true);
  //   try {
  //     //lấy ra dữ liệu của bảng Sales Receipt Line và lấy ra max Line No_
  //     //max(Line No_) dùng để insert tiếp tục cho bảng Sales Receipt Line khi người dùng thêm số chứng từ
  //     let sql = `SELECT b.[MaxLine],* FROM [ViewSalesReceiptLine] a`;
  //     sql += ` cross join (select max([LineNo]) [MaxLine] from [ViewSalesReceiptLine]  where [DocumentNo]='${itemSelect.No}') b`;
  //     sql += ` where a.[DocumentNo]='${itemSelect.No}'`;
  //     const h = await AccessData.GetDataTable(idsql, pwsql, sql);
  //     setdataLine(h.value[0]);
  //     if (h.value[0].length > 0) {
  //       setCheckLine(h.value[0].length);
  //       setMaxLine(h.value[0][0].MaxLine);
  //     }
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     //setIsLoading(false);
  //   }
  // };
  const trigger = async (name, value) => {
    // tạo nên 1 object trong đó có ...tbSalesReceiptHeader là để sao chép dữ liệu từ tbSalesReceiptHeader
    // và computed property  [name]: value --> trong đó key name sẽ nhận giá trị tên key là value
    let r = { ...tbDocumentDimensionSalesReceipt, [name]: value };
    if (parseInt(r.Amount) === 0) {
      r.Amount = amount;
    }
    let sql, data;
    switch (name) {
      case "DimensionCode":
        r.Description = "";
        r.DimensionValueCode = [];
        sql = `select [Table ID] [TableID]
          from [Dimension] where [Code] = '${r.DimensionCode}'`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.TableID = AccessData.IsDBNULL(data[0].TableID, 0);
          
        }
        break;
      case "DimensionValueCode":
        sql = `select a.[Name]
            from [Dimension Value] a  where a.[Code] = '${r.DimensionValueCode}'`;
        //data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        //console.log(data);
        if (data.length > 0) {
          //giá trị lấy trong bảng Customer
          r.Description = AccessData.IsDBNULL(data[0].Name, "");
         
        }
        break;
      default:
        //throw new Error("Invalid name: " + name);
        break;
    }
    return r;
  };
  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    setTBDocumentDimensionSalesReceipt(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBDocumentDimensionSalesReceipt(dataTrigger);
    // if (name === "AppliestoDocNo") {
    //   setTBSalesReceiptHeader((c) => ({
    //     ...c,
    //     [name]: value.toString().replace(/,/g, "|"),
    //   }));
    // }
    // if (name === "BilltoCustomerNo") {
    //   setTBSalesReceiptHeader((c) => ({
    //     ...c,
    //     [name]: value,
    //     ["AppliestoDocNo"]: [],
    //   }));
    //   setdataNew([]);
    // }
  };

  // const handleSelect = async (name, value) => {
  //   const check = await trigger(name, value);
  //   if (name === "AppliestoDocNo") {
  //     setTBSalesReceiptBankHeader((check) => ({
  //       ...check,
  //       [name]: value.toString().replace(/,/g, "|"),
  //     }));
  //   }
  //   if (name === "BilltoCustomerNo") {
  //     setTBSalesReceiptBankHeader((check) => ({
  //       ...check,
  //       [name]: value,
  //       ["AppliestoDocNo"]: [],
  //     }));
  //   } else {
  //     setTBSalesReceiptBankHeader(check);
  //   }
  // };
  // const handleSelect = (name, value) => {
  //   if (name === "AppliestoDocNo") {
  //     setTBSalesReceiptHeader((pre) => ({
  //       ...pre,
  //       [name]: value.toString().replace(/,/g, "|"),
  //     }));
  //   } else {
  //     setTBSalesReceiptHeader((pre) => ({
  //       ...pre,
  //       [name]: value,
  //     }));
  //   }
  // };
  // const handleCheckbox = (name) => {
  //   setTBSalesReceiptHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClear = () => {
    setTBDocumentDimensionSalesReceipt(itemSelect);
    ResetValueColumn();
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (tbDocumentDimensionSalesReceipt.DimensionValueCode.length < 1) {
      setNotic({
        result: "error",
        message: "Giá trị phân tích bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {     
      let strSQLUpdateDimension = `update [Document Dimension] set `;
      strSQLUpdateDimension += `[Dimension Code]=N'${tbDocumentDimensionSalesReceipt.DimensionCode}',[Dimension Value Code] = N'${tbDocumentDimensionSalesReceipt.DimensionValueCode}',[Description]=N'${tbDocumentDimensionSalesReceipt.Description}',[Amount]=${tbDocumentDimensionSalesReceipt.Amount}`;
      strSQLUpdateDimension += ` where [RowID]=${tbDocumentDimensionSalesReceipt.RowID};`;

      //console.log(strSQLUpdateHeader);
      //let strSalesReceiptHeaderLine = strSQLUpdateDimension
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQLUpdateDimension);
      //console.log('LOG',pC);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(PageF,docNo,lineNo);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật thành công`,
        });
        //handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
      setLoading(false);
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-row"
        ></Modal.Open>
        <Modal.Body
          name="update-row"
          title="cập nhật dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesReceiptHeader.No} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phân tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DimensionCode"
                  //defaultValue={pUser1}
                  value={tbDocumentDimensionSalesReceipt.DimensionCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDimensionCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Giá trị mã phân tích:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DimensionValueCode"
                  //defaultValue={pUser2}
                  value={tbDocumentDimensionSalesReceipt.DimensionValueCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDimensionValueCode(
                    tbDocumentDimensionSalesReceipt.DimensionCode,
                    tbDocumentDimensionSalesReceipt.TableID
                  )}
                  trigger={tbDocumentDimensionSalesReceipt.DimensionCode}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên giá trị phân tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={tbDocumentDimensionSalesReceipt.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Amount"
                  name="Amount"
                  value={tbDocumentDimensionSalesReceipt.Amount}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default UpdateRow;
