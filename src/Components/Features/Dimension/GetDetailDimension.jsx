import InputContainer from "../../Container/InputContainer";
import { Label } from "../../Common";
import * as IconsMd from "react-icons/md";
import AccessData from "../../../AccessData/AccessData";
import { Select } from "antd";
import {SelectList,Checkbox} from "../../Common";
import moment from "moment";
import { useState,useEffect } from "react";
import { strSQLDimensionGroup,strSQLUnitMeasures ,strSQLTableID,strSQLGetDataIntLookup} from "../../../SQLQueries/DimensionQueries";
import RowInput from "../../Views/RowInput/RowInput";
function GetDetailDimension({tbDimension,idsql,pwsql}) {
const [isLoading, setIsLoading] = useState(false);
  const [tbDimension2, setTBDimension2] = useState()
  // let chec=AccessData.GetDataTable(idsql, pwsql, strSQLGetDataIntLookup(tbDimension.TableID)).then(res=>{
  //   const checkValueEntry = res.value;
  //   console.log(checkValueEntry[0][0].Description)
  //   setTBDimension2(checkValueEntry[0][0].Description)
  // })
 // let chec=AccessData.GetDataTable(idsql, pwsql, strSQLGetDataIntLookup(tbDimension.TableID))
  
  //console.log(chec.value[0])


  //console.log(tbDimension2)
  // const handleSelect = (name, value) => {
 
  //     setTBDepartment((pre) => ({
  //       ...pre,
  //       [name]: value,
  //     }));
  
  // };
  const HandlerChange = (val, c) => {
    //props.handler(val,c);
  }
  return (
    <>
      <div className="flex flex-wrap w-screen items-center mb-1 pt-1">
        <RowInput valueinput={tbDimension.Code} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:true, allowClear:false, type:0, kind:"lable",id:"RowInput0",mode:"",title:"Mã:",bgstyle1 : "", bgstyle2: "w-1/3 pl-2", titlestyle:"", bgstyle3:"w-2/3 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle:"block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium text-[#fc0b03]"}} />
        <RowInput valueinput={tbDimension.Name} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:true, allowClear:false, type:0, kind:"lable",id:"RowInput01",mode:"",title:"Tên:",bgstyle1 : "", bgstyle2: "w-1/3 pl-2", titlestyle:"", bgstyle3:"w-2/3 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle:"block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium text-[#fc0b03]"}} />
        <RowInput valueinput={tbDimension.DimensionGroup} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:true, allowClear:false, type:0, kind:"lable",id:"RowInput02",mode:"", title:"Nhóm mã phân tích:",bgstyle1 : "", bgstyle2: "w-1/3 pl-2", titlestyle:"", bgstyle3:"w-2/3 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle:"block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium text-[#fc0b03]"}} />
        <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
          <div className="w-1/3 pl-2">
            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
              Loại giá trị MPT:
            </label>
          </div>
          <div className="w-2/3 bg-white">
            <SelectList value={tbDimension.TableID} disabled={true} name='TableID' loading={setIsLoading} idsql={idsql} pwsql={pwsql} strSQL={strSQLTableID} />
          </div>
        </div>
        <RowInput valueinput={tbDimension.Description} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:true, allowClear:false, type:0, kind:"lable",id:"RowInput03",mode:"",title:"Diễn Giải:",bgstyle1 : "", bgstyle2: "w-1/3 pl-2", titlestyle:"", bgstyle3:"w-2/3 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle:"block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium text-[#fc0b03]"}} />
        <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
          <div className="w-1/3 pl-2">
            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
              Bị Khóa:
            </label>
          </div>
          <div className="w-2/3 border-[#d6d6d6] border-b-[1px] bg-white">
            <Checkbox
              value={tbDimension.Blocked}
            //onChange={() => handleCheckbox("Blocked")}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default GetDetailDimension;
