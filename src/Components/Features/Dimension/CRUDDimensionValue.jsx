import {
  Modal,
  Loading,
  SelectList,
  Input,
  Label,
  Checkbox,
} from "../../Common";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsRi from "react-icons/ri";
// import * as Icons from "react-icons/bs";
import { IoIosTrash } from "react-icons/io";
import AccessData from "../../../AccessData/AccessData";
import {
  strSQLDimensionValueType,
  strSQLTotalling,
} from "../../../SQLQueries/DimensionValueQueries";

import { useEffect, useState } from "react";
import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import { RiEdit2Line } from "react-icons/ri";
import { BsInfo } from "react-icons/bs";

function AddNewRowDV({
  idsql,
  pwsql,
  //columnTable,
  //data,
  //listTypeOfUM,
  initDimensionValue,
  GetListItem,
  PageF,
  Code,
  setNotic,
  listDimensionValue,
}) {

  const [isLoading, setIsLoading] = useState(false);
  const [tbDimensionValue, setTBDimensionValue] = useState(initDimensionValue);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "DimensionCode") {
      setTBDimensionValue((prev) => ({
        ...prev,
        [name]: value,
        ["Totaling"]: "",
      }));
    } else {
      setTBDimensionValue((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSelect = (name, value) => {
    setTBDimensionValue((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  // console.log( typeof tbCompany.CountryCode)
  const handleCheckbox = (name) => {
    setTBDimensionValue((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBDimensionValue(initDimensionValue);
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let CheckResult = listDimensionValue.filter((item) => {
      return item.Code === tbDimensionValue.Code;
    });
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test( tbDimensionValue.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else if (CheckResult.length > 0) {
      result = "Error";
      message += "Mã " + tbDimensionValue.Code + " đã tồn tại!!!.\r\n ";
    }
    else if (tbDimensionValue.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã!!!.\r\n";
    }

    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      // const no = await AccessData.GenerateOrderNo(
      //   idsql,
      //   pwsql,
      //   "Customer",
      //   "AND [Type] = 1"
      // );
      let strcolin =
        "[Code],[Name],[Dimension Value Type],[Totaling],[Blocked],[Indentation],[Dimension Code]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Dimension Value",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll(
          "_0Code0_",
          AccessData.IsDBNULL(tbDimensionValue.Code, "")
        );
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbDimensionValue.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0Dimension Value Type0_",
          AccessData.IsDBNULL(tbDimensionValue.DimensionValueType, 0)
        );
        strSql = strSql.replaceAll(
          "_0Totaling0_",
          AccessData.IsDBNULL(
            tbDimensionValue.Totaling.toString().replace(/,/g, "|"),
            ""
          )
        );
        strSql = strSql.replaceAll(
          "_0Blocked0_",
          AccessData.IsDBNULL(tbDimensionValue.Blocked, 0)
        );
        strSql = strSql.replaceAll(
          "_0Indentation0_",
          AccessData.IsDBNULL(tbDimensionValue.Indentation, 0)
        );
        strSql = strSql.replaceAll(
          "_0Dimension Code0_",
          AccessData.IsDBNULL(Code, "")
        );

        let pC = await AccessData.SetDatabase(idsql, idsql, strSql);

        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          //ResetValueColumnUM();
          setTBDimensionValue(initDimensionValue);
          await GetListItem(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbDimensionValue.Code.toString()} thành công!!!`,
          });
          setIsLoading(false);
          //return { status: "success" };
        } else {
          setNotic({
            result: "success",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };
  if (!tbDimensionValue) return null;
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDimensionValue.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDimensionValue.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Giá Trị Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDimensionValue.DimensionValueType}
                  name="DimensionValueType"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDimensionValueType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DimensionCode"
                  name="DimensionCode"
                  value={Code}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  // defaultValue={tbDimensionValue.DimensionCode?tbDimensionValue.Totaling:[]}
                  value={
                    tbDimensionValue.Totaling ? tbDimensionValue.Totaling : []
                  }
                  name="Totaling"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={Code}
                  strSQL={strSQLTotalling(Code)}
                  mode="multiple"
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bị Khóa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDimensionValue.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Căn Lề:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Indentation"
                  name="Indentation"
                  value={tbDimensionValue.Indentation}
                  onChange={handleChange}
                  type="number"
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
export function UpdateRowDV({
  idsql,
  pwsql,
  //columnTable,
  //data,
  //listTypeOfUM,
  initDimensionValue,
  GetListItem,
  PageF,
  setNotic,
  ResetValueColumnDV,
  listDimensionValue
}) {
  const [isLoading, setIsLoading] = useState(false);
  //const [unitMeasure, setUnitMeasure] = useState(initUnitMeasure);
  const [tbDimensionValue, setTBDimensionValue] = useState(initDimensionValue);

  useEffect(() => {
    setTBDimensionValue(initDimensionValue);
  }, [initDimensionValue?.RowID]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "DimensionCode") {
      setTBDimensionValue((prev) => ({
        ...prev,
        [name]: value,
        ["Totaling"]: "",
      }));
    } else {
      setTBDimensionValue((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  
  const handleSelect = (name, value) => {
    setTBDimensionValue((pre) => ({
      ...pre,
      [name]: value.toString().replace(/,/g, "|"),
    }));
  };
  // console.log( typeof tbCompany.CountryCode)
  const handleCheckbox = (name) => {
    setTBDimensionValue((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBDimensionValue(initDimensionValue);
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    // let sqlUpdate = await AccessData.sqlUpdate(
    //   "[Item Unit of Measure]",
    //   columnTable,
    //   unitMeasure,
    //   data,
    //   listTypeOfUM
    // );
    let message = "";
    let result = "";
    let CheckResult = listDimensionValue.filter((item) => {
      return item.Code === tbDimensionValue.Code && parseInt(item.RowID) !== parseInt(tbDimensionValue.RowID);
    });
    
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test( tbDimensionValue.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }else if (CheckResult.length > 0) {
      result = "Error";
      message += "Mã " + tbDimensionValue.Code + " đã tồn tại!!!.\r\n ";
    }
    else if (AccessData.CheckValidString(tbDimensionValue.Code) !== true) {
      result = "Error";
      message += "Mã " + tbDimensionValue.Code + " không đúng!!!.\r\n";
    }
    else if (tbDimensionValue.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã!!!.\r\n";
    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      let strSql = `UPDATE [Dimension Value] set 
          [Code] = N'${AccessData.IsDBNULL(tbDimensionValue.Code, "")}',
          [Name] = N'${AccessData.IsDBNULL(tbDimensionValue.Name, "")}',
          [Dimension Value Type] = ${AccessData.IsDBNULL(tbDimensionValue.DimensionValueType, 0)},
          [Totaling] = N'${AccessData.IsDBNULL(tbDimensionValue.Totaling.replace(/,/g, "|"), "")}',
          [Blocked] = ${AccessData.IsDBNULL(tbDimensionValue.Blocked, 0)},
          [Indentation] = ${AccessData.IsDBNULL(tbDimensionValue.Indentation, 0)},
          [Dimension Code] = N'${AccessData.IsDBNULL(tbDimensionValue.DimensionCode, "")}'
          WHERE [RowID] = ${tbDimensionValue.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

      if (pC.value[0].toString() === "success") {
        ResetValueColumnDV();
        await GetListItem(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbDimensionValue.Code} - ${tbDimensionValue.Description} thành công!!!`,
        });
        return { status: "success" };

      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
      }
      setIsLoading(false);
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-row"
        ></Modal.Open>
        <Modal.Body
          name="edit-row"
          title="Chỉnh sữa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Mshh' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='ItemNo' name='ItemNo' value={unitMeasure.ItemNo} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDimensionValue.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDimensionValue.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Giá Trị Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDimensionValue.DimensionValueType}
                  name="DimensionValueType"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDimensionValueType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DimensionCode"
                  name="DimensionCode"
                  value={tbDimensionValue.DimensionCode}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  //defaultValue={tbDimension.Totaling?tbDimension.Totaling.toString.split("|"):[]}
                  value={tbDimensionValue.Totaling?tbDimensionValue.Totaling.split("|"):[]}
                  name="Totaling"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={tbDimensionValue.DimensionCode}
                  strSQL={strSQLTotalling(tbDimensionValue.DimensionCode)}
                  mode="multiple"
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bị Khóa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDimensionValue.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Căn Lề:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Indentation"
                  name="Indentation"
                  value={tbDimensionValue.Indentation}
                  onChange={handleChange}
                  type="number"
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
export function DeleteRowDV({
  itemSelectUM,
  idsql,
  pwsql,
  GetListItem,
  ResetValueColumnDV,
  PageF,
  setNotic,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = "";
    strSql = "DELETE FROM [Dimension Value] ";
    strSql +=
      " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelectUM.RowID, 0) + "";
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumnDV();
      await GetListItem(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa ${itemSelectUM.Code} - ${itemSelectUM.Name}`,
      });
      setIsLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-row"
        />
        <Modal.Body
          name="delete-row"
          title="Xóa dữ liệu"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
          //   handleClear={handleClearCustomer}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa dữ liệu {itemSelectUM.Code} -{" "}
            {itemSelectUM.Name} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function ReadRowDV({ tbDimensionValue, idsql, pwsql }) {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<BsInfo size={20} color="#fff" />}
          opens="read-row"
        />
        <Modal.Body name="read-row" title="Xem thông tin dữ liệu" closeBtn>
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDimensionValue.Code}
                  //onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDimensionValue.Name}
                  //onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Giá Trị Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbDimensionValue.DimensionValueType}
                  name="DimensionValueType"
                  //onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDimensionValueType}
                  disabled
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Phân Tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DimensionCode"
                  name="DimensionCode"
                  value={tbDimensionValue.DimensionCode}
                  //onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  //defaultValue={tbDimension.Totaling?tbDimension.Totaling.toString.split("|"):[]}
                  value={tbDimensionValue.Totaling?tbDimensionValue.Totaling.split("|"):[]}
                  name="Totaling"
                  //onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={tbDimensionValue.DimensionCode}
                  strSQL={strSQLTotalling(tbDimensionValue.DimensionCode)}
                  mode="multiple"
                  disabled
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Bị Khóa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDimensionValue.Blocked}
                  //onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Căn Lề:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Indentation"
                  name="Indentation"
                  value={tbDimensionValue.Indentation}
                 // onChange={handleChange}
                  type="number"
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
export default AddNewRowDV;
