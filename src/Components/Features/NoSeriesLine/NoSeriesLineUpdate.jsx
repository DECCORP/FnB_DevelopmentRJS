import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import { Modal } from "../../Common";
import AccessData from "../../../AccessData/AccessData";
import RowInput from "../../Views/RowInput/RowInput";
import { RiEdit2Line } from "react-icons/ri";

function NoSeriesLineUpdate({
  GetListDef,
  ColumnName,
  ColumnValue,
  itemSelect,
  ResetValueColumn,
  Page
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {
    id: idsql,
    pw: pwsql,
    UserID: UserID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
    LocationCode: LocationCode,
  } = location.state.params.tb[0];

  const [tbNoSeriesSetup, settbNoSeriesSetup] = useState(itemSelect);

  const HandlerRowInputChange = async (value, type, item) => {
    if (type === 'SeriesCode') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        SeriesCode: AccessData.IsDBNULL(value, '')
      }));
    }
    else if (type === 'Code') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        Code: AccessData.IsDBNULL(value, '')
      }));
    }
    else if (type === 'StartingNo') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        StartingNo: AccessData.IsDBNULL(value, '')
      }));
    }
    else if (type === 'EndingNo') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        EndingNo: AccessData.IsDBNULL(value, 0)
      }));
    }
    else if (type === 'IncrementbyNo') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        IncrementbyNo: AccessData.IsDBNULL(value, 0)
      }));
    }
    else if (type === 'LastNoUsed') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        LastNoUsed: AccessData.IsDBNULL(value, 0)
      }));
    }
    else if (type === 'Open') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        Open: AccessData.IsDBNULL(value, 0)
      }));
    }
    else if (type === 'Description') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        Description: AccessData.IsDBNULL(value, '')
      }));
    }
    else if (type === 'SourceCode') {
      let sc = AccessData.IsDBNULL(value, '');
      let OSc = "";
      if (resOrder.toString().length > 0) { OSc =  " AND  e.[Source Code]=N'" + sc + "'"; } //AccessData.CheckRangeLike(" AND ", "e.Code", resOrder.toString(), 0) +
      let h = null;
      h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListRespon(l);
      }
      settbNoSeriesSetup((pre) => ({
        ...pre,
        SourceCode: sc,
        ResponsibilityCenter: "",
        LocationCode:""
      }));
    }
    else if (type === 'ResponsibilityCenter') {      
      let rp = AccessData.IsDBNULL(value, '');
      let OSc = "";
      //if (LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", LocationCode.toString(), 0); }
      if (tbNoSeriesSetup.SourceCode.toString().length > 0) { OSc += " AND r.[Source Code] = N'" + tbNoSeriesSetup.SourceCode.toString() +"'"; }
      OSc += " AND r.[Responsibility Center] = N'"+ rp +"' ";
      let h = null;
      h = await AccessData.GetListLocation(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListLocation(l);
      }
      settbNoSeriesSetup((pre) => ({
        ...pre,
        ResponsibilityCenter: rp,
        LocationCode:""
      }));
    }
    else if (type === 'LocationCode') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        LocationCode: AccessData.IsDBNULL(value, '')
      }));
    }
    else if (type === 'Type') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        Type: AccessData.IsDBNULL(value, 0)
      }));
    }
    else if (type === 'AllowEdit') {
      settbNoSeriesSetup((pre) => ({
        ...pre,
        AllowEdit: AccessData.IsDBNULL(value, 0)
      }));
    }
  };
  


  const handleClear =async () => {
    settbNoSeriesSetup(itemSelect);
  };

  const handleSubmit = async () => {
    setLoading(true);
    let result = "";
    let message = "";
    const CodePattern = /^[A-Za-z0-9]+$/;
    if(!tbNoSeriesSetup.RowID || parseInt(tbNoSeriesSetup.RowID)< 1){
      result = "error";
      message += "Lỗi chưa số series để cập nhật\r\n";
    } else if(!tbNoSeriesSetup.SeriesCode || tbNoSeriesSetup.SeriesCode.length < 1){
      result = "error";
      message += "Lỗi chưa chọn số series\r\n";
    } else if (!tbNoSeriesSetup.Code || tbNoSeriesSetup.SeriesCode.length < 1 || tbNoSeriesSetup.Code === "") {
      result = "error";
      message += "Lỗi chưa nhập mã Code";
    } else if (!CodePattern.test(tbNoSeriesSetup.Code)) {
      result = "Error";
      message += "Mã Code chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    } else if (tbNoSeriesSetup.SeriesCode.length > 50) {
      result = "error";
      message += "Lỗi mã Code đã nhập vượt 50 ký tự cho phép\r\n";
    } else if (!tbNoSeriesSetup.Description || tbNoSeriesSetup.Description.length < 1 || tbNoSeriesSetup.Description === "") {
      result = "error";
      message += "Lỗi chưa nhập diễn giải\r\n";
    } else if (tbNoSeriesSetup.Description.length > 50) {
      result = "error";
      message += "Lỗi diễn giải đã nhập vượt 50 ký tự cho phép\r\n";
    } else if (parseInt(tbNoSeriesSetup.IncrementbyNo) < 0) {
      result = "error";
      message += "Lỗi tăng theo số không được < 0\r\n";
    } else if (parseInt(tbNoSeriesSetup.EndingNo) < 0) {
      result = "error";
      message += "Lỗi số kết thúc không được < 0\r\n";
    }
    if(result===""){
      let strSQL = `SELECT TOP 1 e.[Description] FROM [No_ Series Line] e WHERE e.[Code]=N'${tbNoSeriesSetup.Code}' AND e.[RowID] != ${tbNoSeriesSetup.RowID};`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h) {
        let p = h.value[0];
        if(p.length >0){
          result = "error";
          message += "Lỗi mã Code đã được khai báo ở " + AccessData.IsDBNULL(p[0].Description, "") + "\r\n";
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
      if (itemSelect !== tbNoSeriesSetup) {
        let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, 'No_ Series Line',
          `[Code]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.Code, '')}'
          ,[Starting No_]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.StartingNo, '')}'
          ,[Ending No_]=${AccessData.IsDBNULL(tbNoSeriesSetup.EndingNo, 0)}
          ,[Increment-by No_]=${AccessData.IsDBNULL(tbNoSeriesSetup.IncrementbyNo, 0)}
          ,[Last No_ Used]=${AccessData.IsDBNULL(tbNoSeriesSetup.LastNoUsed, 0)}
          ,[Open]=${AccessData.IsDBNULL(tbNoSeriesSetup.Open, 0)}
          ,[Source Code]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.SourceCode, '')}'
          ,[Description]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.Description, '')}'
          ,[Responsibility Center]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.ResponsibilityCenter, '')}'
          ,[Location Code]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.LocationCode, '')}'
          ,[UserID]=N'${AccessData.IsDBNULL(tbNoSeriesSetup.UserID, '')}'
          ,[Type]=${AccessData.IsDBNULL(tbNoSeriesSetup.Type, 0)}
          ,[AllowEdit]=${AccessData.IsDBNULL(tbNoSeriesSetup.AllowEdit, 0)}`
          ,`[RowID]=${AccessData.IsDBNULL(tbNoSeriesSetup.RowID, 0)};`
        );
        let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
        if (pC.value[0].toString() === "success") {
          await GetListDef(Page, ColumnValue);
          // setNotic({
          //   result: "success",
          //   message: "Thành công",
          // });
          await ResetValueColumn();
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
          await ResetValueColumn();
          await handleClear();
          setLoading(false);
          return { status: "success" };
      }  
      setLoading(false);
    }
  };

  const [ListSourceCode, setListSourceCode] = useState([]);
  const [ListRespon, setListRespon] = useState([]);
  const [ListLocation, setListLocation] = useState([]);

  const LoadData = async () => {
    settbNoSeriesSetup(itemSelect);

    let OSc = "";
    //if (srcOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", srcOrder.toString(), 0); }
    let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListSourceCode(l);
    }    
    OSc = "";
    //if (resOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", resOrder.toString(), 0); }
    h = null;
    h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListRespon(l);
    }
    OSc = "";
    //if (LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", LocationCode.toString(), 0); }
    if (tbNoSeriesSetup.SourceCode.toString().length > 0) { OSc += AccessData.CheckRangeLike(" AND ", "r.[Source Code]", tbNoSeriesSetup.SourceCode.toString(), 0); }
    if (tbNoSeriesSetup.ResponsibilityCenter.toString().length > 0) { OSc += AccessData.CheckRangeLike(" AND ", "r.[Responsibility Center]", tbNoSeriesSetup.ResponsibilityCenter.toString(), 0); }
    h = null;
    h = await AccessData.GetListLocation(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListLocation(l);
      if (l && l.length === 1) {
      }
    }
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
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.Code} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'Code', kind: 'input', id: 'RowI3', mode: '',
               title: 'Code',require:'(*)', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.Description} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'Description', kind: 'textarea', id: 'RowI16', mode: '', 
              title: 'Diễn giải', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.SourceCode} List={ListSourceCode} type={0} params={{ readOnly: false, allowClear: false, type: 'SourceCode', kind: 'select', id: 'RowI15', mode: '', 
              title: 'Chi nhánh', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.ResponsibilityCenter} List={ListRespon} type={0} params={{ readOnly: false, allowClear: false, type: 'ResponsibilityCenter', kind: 'select', id: 'RowI17', mode: '', 
              title: 'TTPP', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.LocationCode} List={ListLocation} type={0} params={{ readOnly: false, allowClear: false, type: 'LocationCode', kind: 'select', id: 'RowI18', mode: '', 
              title: 'Mã kho', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.StartingNo} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'StartingNo', kind: 'input', id: 'RowI4', mode: '', 
              title: 'Số bắt đầu', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.IncrementbyNo} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'IncrementbyNo', kind: 'int', id: 'RowI7', mode: '', 
              title: 'Tăng theo số', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.LastNoUsed} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'LastNoUsed', kind: 'int', id: 'RowI8', mode: '', 
              title: 'Số đã dùng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.EndingNo} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'EndingNo', kind: 'int', id: 'RowI5', mode: '', 
              title: 'Số kết thúc', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.Open} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'Open', kind: 'int', id: 'RowI10', mode: '', 
              title: 'Open', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.Type} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'Type', kind: 'int', id: 'RowI23', mode: '', 
              title: 'Type', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbNoSeriesSetup.AllowEdit} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 'AllowEdit', kind: 'int', id: 'RowI24', mode: '', 
              title: 'AllowEdit', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default NoSeriesLineUpdate;
