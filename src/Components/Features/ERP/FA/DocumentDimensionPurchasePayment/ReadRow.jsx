import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import * as Icons from "react-icons/bs";

// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";

import {
  strDimensionCode,
  strDimensionValueCode,
} from "../../../../../SQLQueries/ERP/FA/DocumentDimensionSalesReceiptQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function ReadRow({
  //ResetValueColumn,
  itemSelect,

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
    setTBDocumentDimensionSalesReceipt(itemSelect)
  }, [itemSelect?.RowID]);

  
  const handleClear = () => {
    setTBDocumentDimensionSalesReceipt(itemSelect);
    //setdataNew([]);
   // ResetValueColumn();
  };

  
  return (
    <>
      <Modal>
        <Modal.Open
           className="divbutonH bg-[#0F3ED5]"
                     title={<Icons.BsInfo size={20} color="#fff" />}
                     opens="read-row"
        ></Modal.Open>
        <Modal.Body
           name="read-row"
           title="Xem chi tiết dữ liệu"
           closeBtn
         // titleBtn="Cập nhật"
          //typeBtn="update"
          //handleSubmit={handleSubmit}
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
                  //onChange={handleSelect}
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
                  //onChange={handleSelect}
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
                 //onChange={handleChange}
                 readOnly={true}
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
                  //onChange={handleChange}
                  type="number"
                  readOnly={true}

                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReadRow;
