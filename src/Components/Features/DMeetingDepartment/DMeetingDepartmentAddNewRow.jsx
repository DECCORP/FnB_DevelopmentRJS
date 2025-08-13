import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";
//import moment from "moment";
import SelectList from "../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import { Select } from "antd";

import { useState,useEffect } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import {
  strSQLArea,
  strSQLOrganization,
  //strSQLBlockedReason,
  strSQLStructureCode
} from "../../../SQLQueries/DMeetingDepartmentQueries";
//import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function DMeetingDepartmentAddNewRow({
  idsql,
  pwsql,
  initDMeetingDepartment,
  // ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbDMeetingDepartment, setTBDMeetingDepartment] = useState(
    initDMeetingDepartment
  );
  const [itemStructureCode, setItemStructureCode] = useState();
  const [StructureList, setStructurelist] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDMeetingDepartment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBDMeetingDepartment((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  // const handleCheckbox = (name) => {
  //     // setTBDMeetingDepartment(pre => ({...pre, BlockedReason: ""}));
  //     setTBDMeetingDepartment((pre) => ({
  //       ...pre,
  //       BlockedReason:"",
  //       [name]: pre[name] === 1 ? 0 : 1,
      
  
  //     }));
    
  
  // };
  const handleSelectStrucCode = (value) => {
    setItemStructureCode(value);
    setTBDMeetingDepartment((pre) => ({
      ...pre,
      StructureCode: StructureList[value].Code,
      //StructureName: NoSeries[value].Description,
      Volume:StructureList[value].Volume
    }));
  };
  const handleClearCustomer = () => {
    setTBDMeetingDepartment(initDMeetingDepartment);
    setItemStructureCode();

  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let strSQL = `select count(*) [count] from [DepartmentStructureLine] where [DocumentNo]='${tbDMeetingDepartment.StructureCode}'`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h&&tbDMeetingDepartment.StructureCode) {
      let checkCount = h.value[0][0].count;
      if (checkCount<1) {
        result = "error";
        setIsLoading(false);

        setNotic({
          result: result,
          message:
            `Sơ đồ cấu trúc ${tbDMeetingDepartment.StructureCode} chưa thiết lập chỗ ngồi!!!`,
        });
          return;

      }
    }
    if(!result){
      let CheckResult = listDef.filter((item) => {
        return item.Code === tbDMeetingDepartment.Code;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbDMeetingDepartment.Code + " đã tồn tại!!!.\r\n ";
      }
      if (AccessData.CheckValidString(tbDMeetingDepartment.Code) !== true) {
        result = "Error";
        message += "Mã " + tbDMeetingDepartment.Code + " không đúng!!!.\r\n";
      }
      if (tbDMeetingDepartment.Code.trim().length < 1) {
        result = "Error";
        message += "Bạn chưa nhập mã!!!.\r\n";
      }
      if (tbDMeetingDepartment.Name.trim().length < 1) {
        result = "Error";
        message += "Bạn chưa nhập tên phòng họp!!!.\r\n";
      }
      if (parseInt(tbDMeetingDepartment.Blocked)===1 && !tbDMeetingDepartment.BlockedReason) {
        result = "Error";
        message += "Bạn chưa chọn nguyên do khóa không thể sử dụng!!!.\r\n";
      }
      if (tbDMeetingDepartment.Volume.length < 1 || parseInt(tbDMeetingDepartment.Volume)<0) {
        result = "Error";
        message += "Sức chứa tối đa không đúng!!!.\r\n";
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
          "[Code],[Name],[StructureCode],[Volume],[Area],[Contact],[PhoneNumber],[OrganizationCode],[Blocked],[BlockedReason],[Actived],[LastDateModified],[LastUserModified],[LoginID]";
        let H = await AccessData.GetListColumnTableDatabase(
          idsql,
          pwsql,
          "DMeetingDepartment",
          strcolin
        );
        if (H) {
          let strSql = H.value[0];
          strSql = strSql.replaceAll('_0Code0_',AccessData.IsDBNULL(tbDMeetingDepartment.Code,''));
          strSql = strSql.replaceAll('_0Name0_',AccessData.IsDBNULL(tbDMeetingDepartment.Name,''));
          strSql = strSql.replaceAll('_0StructureCode0_',AccessData.IsDBNULL(tbDMeetingDepartment.StructureCode,''));
          strSql = strSql.replaceAll('_0Volume0_',AccessData.IsDBNULL(tbDMeetingDepartment.Volume,''));
          strSql = strSql.replaceAll('_0Area0_',AccessData.IsDBNULL(tbDMeetingDepartment.Area,''));
          strSql = strSql.replaceAll('_0Contact0_',AccessData.IsDBNULL(tbDMeetingDepartment.Contact,''));
          strSql = strSql.replaceAll('_0PhoneNumber0_',AccessData.IsDBNULL(tbDMeetingDepartment.PhoneNumber,''));
          strSql = strSql.replaceAll('_0OrganizationCode0_',AccessData.IsDBNULL(tbDMeetingDepartment.OrganizationCode,''));
          strSql = strSql.replaceAll('_0Blocked0_',AccessData.IsDBNULL(tbDMeetingDepartment.Blocked,0));
          strSql = strSql.replaceAll('_0BlockedReason0_',AccessData.IsDBNULL(tbDMeetingDepartment.BlockedReason,''));
          strSql = strSql.replaceAll('_0Actived0_',AccessData.IsDBNULL(tbDMeetingDepartment.Actived,0));
          strSql = strSql.replaceAll('_0LastDateModified0_',AccessData.IsDBNULL(tbDMeetingDepartment.LastDateModified,''));
          strSql = strSql.replaceAll('_0LastUserModified0_',AccessData.IsDBNULL(tbDMeetingDepartment.LastUserModified,''));
          strSql = strSql.replaceAll('_0LoginID0_',AccessData.IsDBNULL(tbDMeetingDepartment.LoginID,''));
          let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
          if (pC.value[0].toString() === "success") {
            //ResetValueColumn();
            setTBDMeetingDepartment(initDMeetingDepartment);
            handleClearCustomer()
            await GetListDef(PageF);
            setNotic({
              result: "success",
              message: `Bạn đã thêm mới ${tbDMeetingDepartment.Code.toString()} thành công!!!`,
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
    }
    
  };
  useEffect(() => {
    setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLStructureCode)
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item) => ({
            label: item.Code + " " + item.Description,
            value: item.Code,
            ...item,
          }));
          setStructurelist(ListData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setIsLoading(false);
      });
  }, [idsql, pwsql]);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title='Thêm mới dữ liệu'/>}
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
                <Label name="Mã:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDMeetingDepartment.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDMeetingDepartment.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kiểu sơ đồ chỗ ngồi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="StructureCode"
                  name="StructureCode"
                  value={tbDMeetingDepartment.StructureCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kiểu sơ đồ chỗ ngồi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="StructureCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLStructureCode}
                />
              </div>
            </InputContainer> */}
             <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kiểu sơ đồ chỗ ngồi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Select
                  className="w-full flex-wrap text-[13px]"
                  name={"StructureCode"}
                  value={itemStructureCode}
                  onChange={handleSelectStrucCode}
                  showSearch
                  optionFilterProp="children"

                
                >
                  {StructureList.map(({ label }, index) => {
                    return (
                      <Select.Option value={index} key={label}>
                        {label}
                      </Select.Option>
                    );
                  })}
                </Select>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name="Sức chứa tối đa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Volume"
                  name="Volume"
                  value={tbDMeetingDepartment.Volume}
                  onChange={handleChange}
                  type="number"
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khu vực:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="Area"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLArea}
                  value={tbDMeetingDepartment.Area}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên người quản lý:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Contact"
                  name="Contact"
                  value={tbDMeetingDepartment.Contact}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SĐT người quản lý:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={tbDMeetingDepartment.PhoneNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chi, đảng bộ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="OrganizationCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOrganization}
                />
              </div>
            </InputContainer>
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Khóa không thể sử dụng:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='Blocked' name='Blocked' value={tbDMeetingDepartment.Blocked} onChange={handleChange} /></div></InputContainer> */}
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khóa không thể sử dụng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDMeetingDepartment.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Nguyên do khóa không thể sử dụng:" />
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <SelectList
                  name="BlockedReason"
                  value={tbDMeetingDepartment.BlockedReason}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLBlockedReason}
                  disabled={tbDMeetingDepartment.Blocked==1?false:true}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đã sử dụng ?:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDMeetingDepartment.Actived}
                  onChange={() => handleCheckbox("Actived")}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Đã sử dụng:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='Actived' name='Actived' value={tbDMeetingDepartment.Actived} onChange={handleChange} /></div></InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày cập nhật:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastDateModified' name='LastDateModified' value={tbDMeetingDepartment.LastDateModified} onChange={handleChange} /></div></InputContainer>
<InputContainer><div className='w-1/4 pl-2'><Label name='Người cập nhật:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastUserModified' name='LastUserModified' value={tbDMeetingDepartment.LastUserModified} onChange={handleChange} /></div></InputContainer>
<InputContainer><div className='w-1/4 pl-2'><Label name='Người tạo:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LoginID' name='LoginID' value={tbDMeetingDepartment.LoginID} onChange={handleChange} /></div></InputContainer> */}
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

export default DMeetingDepartmentAddNewRow;
