import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { strSQLItemNo, strSQLUnitofMeasure, strSQLType } from "../../../SQLQueries/SalaryStandardCostWorksheetQueries";
import moment from "moment";
import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";

function UpdateRow({
  idsql,
  pwsql,
  initSalary,
  listDef,
  GetListDef,
  setNotic,
  ResetValueColumn,
  PageF,
  userID,
}) {
  const [tbSalary, setTBSalary] = useState(initSalary);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBSalary(initSalary);
  }, [initSalary?.RowID]);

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
      return item.ItemNo === tbSalary.ItemNo && moment(item.StartDate).format('yyyy/MM/DD') === moment(tbSalary.StartDate).format('yyyy/MM/DD')&&parseInt(item.RowID) !== parseInt(tbSalary.RowID);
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
    } else {
      let strSql = " UPDATE [Salary Standard Cost Worksheet] set [Item No_] = N'" + AccessData.IsDBNULL(tbSalary.ItemNo, "") + "',[Description] = N'" + AccessData.IsDBNULL(tbSalary.Description, "") + "',[Type]=" + AccessData.IsDBNULL(tbSalary.Type, 0) + ", [Unit Cost] = " + AccessData.IsDBNULL(tbSalary.UnitCost, 0) + ",[Block] = " + AccessData.IsDBNULL(tbSalary.Block, 0) + "";
      strSql += ",[Unit of Measure Code] =N'" + AccessData.IsDBNULL(tbSalary.UnitofMeasureCode, "") + "',[Start Date] = '" + moment(tbSalary.StartDate).format('yyyy/MM/DD') + "',[End Date] = '" + moment(tbSalary.EndDate).format('yyyy/MM/DD') + "'";
      strSql += " WHERE [RowID] = " + tbSalary.RowID;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbSalary.ItemNo} - ${tbSalary.Description} thành công!!!`,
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
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-row"
        //   handleData={() => {
        //     setCustomer(itemSelect);
        //   }}
        />
        <Modal.Body
          name="edit-row"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn={tbSalary.ItemNo.length < 1 ? null : "Cập nhật"}
          typeBtn="update"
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
                  defaultValue={tbSalary.ItemNo}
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
                  value={moment(tbSalary.StartDate).format('yyyy-MM-DD')}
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
                  value={moment(tbSalary.EndDate).format('yyyy-MM-DD')}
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
      {/* {notic?.result ? (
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
      ) : null} */}
    </>
  );
}

export default UpdateRow;
