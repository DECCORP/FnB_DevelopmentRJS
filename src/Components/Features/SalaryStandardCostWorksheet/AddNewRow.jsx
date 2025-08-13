import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";
import moment from "moment";
import SelectList from "../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import { strSQLItemNo, strSQLUnitofMeasure, strSQLType } from "../../../SQLQueries/SalaryStandardCostWorksheetQueries";
import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function AddNewRow({
  idsql,
  pwsql,
  initSalary,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbSalary, setTBSalary] = useState(initSalary);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBSalary((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBSalary((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleCheckbox = (name) => {
    setTBSalary((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBSalary(initSalary);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    let CheckResult = listDef.filter((item) => {
      return item.ItemNo === tbSalary.ItemNo && moment(item.StartDate).format('yyyy/MM/DD') === moment(tbSalary.StartDate).format('yyyy/MM/DD');
    });
    if (CheckResult.length > 0) {
      result = "Error";
      message += "Mã " + tbSalary.ItemNo + ", " + moment(tbSalary.StartDate).format('MM/DD/yyyy') + " đã tồn tại!!!.\r\n ";
    }
    if (tbSalary.ItemNo.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập mã sản phẩm!!!.\r\n";

    }
    if (!moment(tbSalary.StartDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng ngày bắt đầu!!!.\r\n";
    }

    if (!moment(tbSalary.EndDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng ngày kết thúc!!!.\r\n";
    }

    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    else {
      // const no = await AccessData.GenerateOrderNo(
      //   idsql,
      //   pwsql,
      //   "Customer",
      //   "AND [Type] = 1"
      // );
      let strcolin = "[Item No_],[Description],[Unit Cost],[Type],[Block],[Unit of Measure Code],[End Date],[Start Date]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Salary Standard Cost Worksheet",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Item No_0_', AccessData.IsDBNULL(tbSalary.ItemNo, ""));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbSalary.Description, ''));
        strSql = strSql.replaceAll('_0Unit Cost0_', AccessData.IsDBNULL(tbSalary.UnitCost, 0));
        strSql = strSql.replaceAll('_0Type0_', AccessData.IsDBNULL(tbSalary.Type, 0));
        strSql = strSql.replaceAll('_0Block0_', AccessData.IsDBNULL(tbSalary.Block, 0));
        strSql = strSql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(tbSalary.UnitofMeasureCode, ''));
        strSql = strSql.replaceAll("_0End Date0_", moment(tbSalary.EndDate).format('yyyy/MM/DD'));
        strSql = strSql.replaceAll("_0Start Date0_", moment(tbSalary.StartDate).format('yyyy/MM/DD'));


        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          setTBSalary(initSalary);
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbSalary.ItemNo.toString()} - ${tbSalary.Description.toString()} thành công!!!`,
          });
          setIsLoading(false);
          return { status: "success" };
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
          titleBtn={tbSalary.ItemNo.length < 1 ? null : "Thêm mới"}
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Sản Phẩm:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  //defaultValue={tbSalary.ItemNo}
                  name="ItemNo"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemNo}
                  allowClear={false}
                  showSearch={false}

                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="DVT:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbSalary.UnitofMeasureCode}
                  name="UnitofMeasureCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLUnitofMeasure}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đơn Giá:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="UnitCost"
                  name="UnitCost"
                  value={tbSalary.UnitCost}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Bắt Đầu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="date"
                  id="StartDate"
                  name="StartDate"
                  value={tbSalary.StartDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Kết Thúc:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="date"
                  id="EndDate"
                  name="EndDate"
                  value={tbSalary.EndDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn Giải:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="date"
                  id="Description"
                  name="Description"
                  value={tbSalary.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Type:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbSalary.Type.toString()}
                  name="Type"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khóa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbSalary.Block}
                  onChange={() => handleCheckbox("Block")}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {notic?.result ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">
              <Notic
                type={0}
                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                content={notic.message}
                typeW={notic.result === "success" ? "s" : "e"}
                clear={() => setNotic(null)}
              />
            </div>
          </div>
          <div className="opacity-70 fixed inset-0 z-40"></div>
        </>
      ) : null}
    </>
  );
}

export default AddNewRow;
