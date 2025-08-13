import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Report from "../../../../Views/Reports/Report";
import ModalPrint from "../../../../Common/ModalPrint";
import { useState } from "react";
import {Chart as ChartJS} from 'chart.js/auto';
import {Pie,Bar} from 'react-chartjs-2';
import { Chart, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import ToggleMode from "../../../../Views/ToggleMode/ToggleMode";

Chart.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function ExcuteDB0111({
  itemSelect,
  ResetFilter
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const [mode, setMode] = useState(1);
  //const [listDef, setListDef] = useState([]);
  const [dataSum, setDataSum] = useState({
    S1:0,
    S2:0,
    S3:0,
  });
  const ResetDataSum = async () => {
    setDataSum((pre) => ({
      ...pre,
      S1: 0,
      S2: 0,
      S3: 0,

    }));
  }
  const [dataPieStatus, setDataPieStatus] = useState(null);
  const [dataPieDep, setDataPieDep] = useState(null);
  const [dataBarDep0, setDataBarDep0] = useState(null);
  const [dataBarYear, setDataBarYear] = useState(null);
  
  const handleSubmit = async () => {
    setLoading(true);
    await ResetDataSum();
    let code = "";
    let ms = "";
    if (!itemSelect) {
      code = "error";
      ms = "Lỗi chưa chọn dữ liệu";
    }
    else if (!itemSelect.FFSourceCode||itemSelect.FFSourceCode==="") {
      code = "error";
      ms = "Lỗi chưa chọn chi nhánh";
    }
    if (code !== "") {
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
      return false;
    }
    else {

      let strSQL = `[DB0111]`;
      let Params = ` N'${AccessData.IsDBNULL(itemSelect.FFSourceCode, "")}',
        ${AccessData.IsDBNULL(itemSelect.FFType, 0)},
        '${AccessData.IsDBNULL(itemSelect.FFFromDate, "")} 0:0:0.0',
        '${AccessData.IsDBNULL(itemSelect.FFToDate, "")} 23:59:59.999'`;
      let h = await AccessData.APIExcuteStored(idsql, pwsql, strSQL,Params,0);
      if(h){
        let code = parseInt(h.code[0]);
        if(code===100 ||code===200){
          let list = h.data[0];
          if (list && list.length > 0) {
            const listTotal =  list.filter((item, i) => {
              return AccessData.IsDBNULL(item.Type,0)===0;
            });
            if(listTotal && listTotal.length===1){
              setDataSum((pre) => ({
                ...pre,
                S1: AccessData.IsDBNULL(listTotal[0].TotalAmountLCYCompleted, 0),
                S2: AccessData.IsDBNULL(listTotal[0].TotalAmountLCYNoComplete, 0),
                S3: AccessData.IsDBNULL(listTotal[0].TotalAmountLCY, 0)
              }));
              let result = ({ lb: [], dt: [], bgc: [] });
              let listDataStatus = await getListDataStatus();
              let newdt2 = [].concat(listDataStatus).sort((a, b) => parseInt(a.Code) > parseInt(b.Code) ? 1 : -1);
              for (let i = 0; i < newdt2.length; i++) {
                result.lb.push(AccessData.IsDBNULL(newdt2[i].Description, ""));
                if(parseInt(AccessData.IsDBNULL(newdt2[i].Code,0))===100){
                  result.dt.push(parseFloat(AccessData.IsDBNULL(listTotal[0].Count100, 0)));
                }
                else if(parseInt(AccessData.IsDBNULL(newdt2[i].Code,0))===6){
                  result.dt.push(parseFloat(AccessData.IsDBNULL(listTotal[0].Count6, 0)));
                }
                else if(parseInt(AccessData.IsDBNULL(newdt2[i].Code,0))===5){
                  result.dt.push(parseFloat(AccessData.IsDBNULL(listTotal[0].Count5, 0)));
                }
                else if(parseInt(AccessData.IsDBNULL(newdt2[i].Code,0))===4){
                  result.dt.push(parseFloat(AccessData.IsDBNULL(listTotal[0].Count4, 0)));
                }
                else if(parseInt(AccessData.IsDBNULL(newdt2[i].Code,0))===3){
                  result.dt.push(parseFloat(AccessData.IsDBNULL(listTotal[0].Count3, 0)));
                }                
              }
              if (result.lb.length > 0) {
                let rDT = { labels: result.lb, datasets: [{ label: 'Số lượng ĐNTT', data: result.dt, backgroundColor: ['rgba(255, 241, 135)', 'rgba(207, 148, 255)', 'rgba(128, 255, 253)', 'rgba(56, 63, 255)', 'rgba(4, 179, 15)'], hoverOffset: 4 }] };
                setDataPieStatus(rDT);
              } else {
                setDataPieStatus(null);
              }

            }
            //setListDef(list);
            const listDep =  list.filter((item, i) => {
              return AccessData.IsDBNULL(item.Type,0)===1;
            });
            if (listDep && listDep.length > 0) {
              let resultPie = ({ lb: [], dt: [], bgc: [] });
              let resultBar = ({ lb:[],dt:[] });
              for (let i = 0; i < listDep.length; i++) {
                let Name = AccessData.IsDBNULL(listDep[i].Name, "");
                let Amount  = parseFloat(AccessData.IsDBNULL(listDep[i].TotalAmountLCYCompleted, 0));
                resultPie.lb.push(Name);
                resultPie.dt.push(Amount);
                resultBar.lb.push(Name);               
                resultBar.dt.push(Amount);
              }
              if (resultPie.lb.length > 0) {
                let rDT = { labels: resultPie.lb, datasets: [{ label: 'Giá trị ĐNTT phòng ban', data: resultPie.dt, backgroundColor: ['rgba(0, 8, 168)', 'rgba(74, 192, 255)', 'rgba(0, 189, 151)', 'rgba(0, 153, 38)', 'rgba(128, 232, 0)', 'rgba(210, 255, 31)', 'rgba(250, 255, 115)', 'rgba(255, 222, 102)', 'rgba(175, 135, 255)', 'rgba(170, 0, 217)', 'rgba(232, 0, 186)', 'rgba(227, 0, 98)', 'rgba(199, 0, 0)', 'rgba(207, 207, 207)'], hoverOffset: 4 }] };
                setDataPieDep(rDT);
              } else {
                setDataPieDep(null);
              }
              let dataBar = null;
              if (resultBar.lb.length > 0) {
                dataBar = {
                  labels: resultBar.lb,
                  datasets: [
                    { label: 'Tổng tiền', data: resultBar.dt, backgroundColor: ['rgba(74, 192, 255)'], borderRadius: 5, order: 2 }
                  ]
                };
                setDataBarDep0(dataBar);
              } 
            }
            
            const listYear = list.filter((item, i) => {
              return AccessData.IsDBNULL(item.Type, 0) === 2;
            });
            if (listYear && listYear.length > 0) {
              let result = ({ labels:[],lb:[],dt:[],dt2:[] });
              let byear = 0;
              let nyear = 0;
              for (let i = 0; i < listYear.length; i++) {
                let Name = parseInt(AccessData.IsDBNULL(listYear[i].PostingMonth, 0));
                if (!result.labels.includes(Name)) {
                  result.labels.push(Name);
                }
                let y  = parseInt(AccessData.IsDBNULL(listYear[i].PostingYear, 0));
                if(i===0){
                  byear = y;
                  result.lb.push(byear);  
                }
                else{
                  if(byear !== y){
                    nyear = y;
                    result.lb.push(nyear);  
                  }
                }
                let TotalAmountLCYCompleted = parseFloat(AccessData.IsDBNULL(listYear[i].TotalAmountLCYCompleted, 0));
                if(nyear===0){
                  result.dt.push(TotalAmountLCYCompleted);
                }else{
                  result.dt2.push(TotalAmountLCYCompleted);
                }
              }
              let data = {
                labels: result.labels,
                datasets: [
                  { label: byear, data: result.dt, backgroundColor: ['rgba(255, 245, 64)'], borderRadius: 5 },
                  {label: nyear,data:result.dt2,backgroundColor: ['rgba(25, 0, 214)'],borderRadius:5}
                ]
              };
              setDataBarYear(data);
            }
          }
        }
      }
    }
    setLoading(false);
  };

  const getListDataStatus = async () => {
    setLoading(true);
    let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2]
        FROM [DataIntLookup] d
        WHERE d.[YourReference] = N'SuggestedPayment' AND d.[Code] IN (3,4,5,6,100)
        ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];
        `;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setLoading(false);
      return list;
    }
    return null;
  }

  const LoadData = async () => {
    //setListDef([]);
    if(await handleSubmit()===false){
      return false;
    }
  }

  return (
    <>
      <ModalPrint>
        <ModalPrint.Open
          className="cursor-pointer bg-blue-800 hover:bg-blue-700 py-[5px] px-5 text-white text-sm font-medium rounded-md"
          title={"Thực hiện"}
          opens="printing"
        ></ModalPrint.Open> 
          <ModalPrint.Body
            name="printing"
            title="In phiếu"
            handleLoad={LoadData}
            loadData={true}
          >
            <>
              <Report type={0} hideClose={1} hidePrint={1} hideExcel={1} mode={mode===1?"bg-black":"bg-white"}
                namereport={"DASHBOARD PHÂN TÍCH ĐNTT"} codereport={"DB0111"} Title={"DASHBOARD PHÂN TÍCH ĐNTT"} 
                params={{}}
                ContentDashBoard={
                  <>
                    <div className='flex flex-row flex-wrap w-full h-auto p-2'>
                      <div className='flex flex-row w-full justify-end item-center px-2 mb-2'>
                        <ToggleMode type={0} mode={mode} handleClick={setMode} />
                      </div>
                      <div className='flex flex-row flex-wrap w-1/3 max-[599px]:w-full justify-center item-center px-2 mb-2'>
                        <div className={`flex flex-row flex-wrap w-full h-[80px] justify-center item-center content-center rounded-md ${mode===1?"bg-black border-2 border-green-500":"bg-green-500"}`}>
                          <label className={`block text-center text-5xl w-full font-bold text-white`}>{AccessData.FormatCurrency(dataSum.S1,0,",")}</label>
                        </div>
                      </div>
                      <div className='flex flex-row flex-wrap w-1/3 max-[599px]:w-full justify-center item-center px-2 mb-2'>
                        <div className={`flex flex-row flex-wrap w-full h-[80px] justify-center item-center content-center rounded-md ${mode===1?"bg-black border-2 border-yellow-500":"bg-yellow-500"}`}>
                          <label className={`block text-center text-5xl w-full font-bold text-white`}>{AccessData.FormatCurrency(dataSum.S2,0,",")}</label>
                        </div>
                      </div>
                      <div className='flex flex-row flex-wrap w-1/3 max-[599px]:w-full justify-center item-center px-2 mb-2'>
                        <div className={`flex flex-row flex-wrap w-full h-[80px] justify-center item-center content-center rounded-md ${mode===1?"bg-black border-2 border-blue-400":"bg-blue-400"}`}>
                          <label className={`block text-center text-5xl w-full font-bold text-white`}>{AccessData.FormatCurrency(dataSum.S3,0,",")}</label>
                        </div>
                      </div>
                      <div className={`flex flex-row h-[350px] w-1/2 max-[999px]:w-full p-2 mb-2`}>
                        <div className={`flex flex-wrap h-full w-full ${mode===1?"bg-black":"bg-white "} border border-gray-300 rounded-md shadow-gray-400 shadow-md`}>
                          {dataPieStatus ? (
                            <div className={`flex flex-row h-[300px] w-full justify-center items-center`}>
                              <Pie data={dataPieStatus} options={{ maintainAspectRatio: false, aspectRatio: 1,plugins: {legend: {labels: {color: mode===1?"white":"black"}}} }}  />
                            </div>
                          ) : (<></>)}
                          <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                            <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1 ${mode===1?"text-white":"text-black"}`}>{"Biểu đồ số lượng phiếu ĐNTT"}</p>
                          </div>
                        </div>
                      </div>
                      <div className={`flex flex-row h-[350px] w-1/2 max-[999px]:w-full p-2 mb-2`}>
                        <div className={`flex flex-wrap h-full w-full ${mode===1?"bg-black":"bg-white "} border border-gray-300 rounded-md shadow-gray-400 shadow-md`}>
                          {dataPieDep ? (
                            <div className={`flex flex-row h-[300px] w-full justify-center items-center`}>
                              <Pie data={dataPieDep} options={{ maintainAspectRatio: false, aspectRatio: 1,plugins: {legend: {labels: {color: mode===1?"white":"black"}}} }}  />
                            </div>
                          ) : (<></>)}
                          <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                            <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1 ${mode===1?"text-white":"text-black"}`}>{"Biểu đồ ĐNTT các phòng ban"}</p>
                          </div>
                        </div>
                      </div>
                      <div className={`flex flex-row h-[350px] w-1/2 max-[900px]:w-full p-2 mb-2`}>
                        <div className={`flex flex-wrap h-full w-full ${mode === 1 ? "bg-black" : "bg-white "} border border-gray-300 rounded-md shadow-gray-400 shadow-md`}>
                          {dataBarDep0 !== null && AccessData.IsDBNULL(dataBarDep0.labels[0], "") !== "" ? (
                            <div className={`flex h-[300px] w-full justify-center items-center`}>
                              <Bar data={dataBarDep0} options={{
                                maintainAspectRatio: false, aspectRatio: 1, plugins: { legend: { labels: { color: mode === 1 ? "white" : "black" } } },
                                scales: {
                                  x: { ticks: { color: mode === 1 ? "white" : "black", }, grid: { color: mode === 1 ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)", }, },
                                  y: { ticks: { color: mode === 1 ? "white" : "black", }, grid: { color: mode === 1 ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)", }, },
                                },
                              }} />
                            </div>
                          ) : (<></>)}
                          <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                            <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1 ${mode === 1 ? "text-white" : "text-black"}`}>{"Biểu đồ ĐNTT các phòng ban"}</p>
                          </div>
                        </div>
                      </div>
                      {AccessData.IsDBNULL(itemSelect.FFType, 0) === 1 ?
                        <div className={`flex flex-row h-[350px] w-1/2 max-[900px]:w-full p-2 mb-2`}>
                          <div className={`flex flex-wrap h-full w-full ${mode === 1 ? "bg-black" : "bg-white "} border border-gray-300 rounded-md shadow-gray-400 shadow-md`}>
                            {dataBarYear !== null && AccessData.IsDBNULL(dataBarYear.labels[0], "") !== "" ? (
                              <div className={`flex h-[300px] w-full justify-center items-center`}>
                                <Bar data={dataBarYear} options={{ maintainAspectRatio: false, aspectRatio: 1, responsive: true, plugins: { legend: { position: 'top' }},
                                  scales: {
                                    x: {ticks: {color: mode === 1 ? "white" : "black", }, grid: {color: mode === 1 ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)", }, },
                                    y: {ticks: {color: mode === 1 ? "white" : "black", }, grid: {color: mode === 1 ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)", }, },
                                  },
                                }} />
                              </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                              <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1 ${mode === 1 ? "text-white" : "text-black"}`}>{"Biểu đồ so sánh ĐNTT các năm"}</p>
                            </div>
                          </div>
                        </div>
                        :
                        <></>}
                    </div>                    
                  </>
                }
              />
            </>
          </ModalPrint.Body>
      </ModalPrint>
    </>
  );
}
export default ExcuteDB0111;
