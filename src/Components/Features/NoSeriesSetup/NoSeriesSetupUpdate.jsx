import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import { Modal } from "../../Common";
import AccessData from "../../../AccessData/AccessData";
import RowInput from "../../Views/RowInput/RowInput";
import { RiEdit2Line } from "react-icons/ri";

function NoSeriesSetupUpdate({
  GetListDef,
  listDef,
  ColumnName,
  ColumnValue,
  ReloadDataSelected
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {
    id: idsql,
    pw: pwsql,
  } = location.state.params.tb[0];

  const [NoSeriesSetup, setNoSeriesSetup] = useState(ColumnValue);

  const HandlerRowInputChange = async (value, type, item) => {
    if (type === 'Code') {
      setNoSeriesSetup(AccessData.IsDBNULL(value, ''));
    }
    
  }; 


  const handleClear =async () => {
    setNoSeriesSetup(ColumnValue);
  };

  const handleSubmit = async () => {
    setLoading(true);
    let result = "";
    let message = "";
    const CodePattern = /^[A-Za-z0-9]+$/;
    if(!listDef || listDef.length< 1){
      result = "error";
      message += "Lỗi không có dữ liệu Number Sequence để cập nhật\r\n";
    } else if(!NoSeriesSetup || NoSeriesSetup.length< 1 || NoSeriesSetup===""){
      result = "error";
      message += "Lỗi chưa nhập số series để cập nhật\r\n";
    } else if (!CodePattern.test(NoSeriesSetup)) {
      result = "Error";
      message += "Số series chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    } else if(NoSeriesSetup.length > 50){
      result = "error";
      message += "Lỗi số series đã nhập vượt 50 ký tự cho phép\r\n";
    } 
    if(result===""){
      const targetVal = String(NoSeriesSetup).trim().toLowerCase();
      for (const [key, val] of Object.entries(listDef[0])) {
        if (key === ColumnName) continue;
        const compareVal = String(val).trim().toLowerCase();
        if (compareVal === targetVal) {
          result = "error";
          message += `Giá trị ${NoSeriesSetup} bị trùng với dữ liệu tại series "${key}"`;
          break;
        }
      }
    }  
    if (result !== "") {
      setNotic({
        result: result,
        message: message,
      });
      setLoading(false);
      return { status: result };
    }
    else {
      if (ColumnValue !== NoSeriesSetup) {
        let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, 'Number Sequence',
          `[${ColumnName}]=N'${AccessData.IsDBNULL(NoSeriesSetup, '')}'`
          ,`1=1`
        );
        sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, 'No_ Series Line',
          `[Series Code]=N'${AccessData.IsDBNULL(NoSeriesSetup, '')}'`
          ,` [Series Code]=N'${AccessData.IsDBNULL(ColumnValue, '')}'`
        );
        let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
        if (pC.value[0].toString() === "success") {
          await GetListDef();
          await ReloadDataSelected(ColumnName);
          await handleClear();
          setLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
          });
          setLoading(false);
        }

      }   
      else{        
          await handleClear();
          setLoading(false);
          return { status: "success" };
      }  
      setLoading(false);
    }
  };


  const LoadData = async () => {
    setNoSeriesSetup(ColumnValue);

  }
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Cập nhật số series"/>}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title={`Cập nhật số series ${ColumnName}`}
          //closeBtn
          titleBtn="Thực hiện"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
          handleLoad={LoadData}
          loadData={true}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[700px] max-[699px]:w-full">
            <div className='dv0'><RowInput valueinput={NoSeriesSetup} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'Code', kind: 'input', id: 'RowI3', mode: '',
               title: ColumnName,require:'(*)', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default NoSeriesSetupUpdate;
