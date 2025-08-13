import InputContainer from "../../Container/InputContainer";
  import {

    Label,

  } from "../../Common";
//import * as IconsMd from "react-icons/md";

import { IoMdCheckbox } from "react-icons/io";
import AccessData from "../../../AccessData/AccessData";
import moment from "moment";
// import RowInput from "../../Views/RowInput/RowInput";
function GetDetailItem (BHItem) {
    return (
      <>
        <div className="flex flex-wrap w-full items-center mb-1">
          {/* <RowInput valueinput={BHItem.No} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 0, kind: "lable", id: "RowInput0", mode: "", title: "Mã HH:", bgstyle1: "flex md:items-end mb-2 w-1/2 py-1 max-md:w-full", bgstyle2: "w-1/5 pl-2", titlestyle: "", bgstyle3: "w-4/5 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle: "" }} />
          <RowInput valueinput={BHItem.Name} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 0, kind: "textarea", id: "RowInput01", mode: "", title: "Tên HH:", bgstyle1: "flex md:items-end mb-2 w-1/2 py-1 max-md:w-full", bgstyle2: "w-1/5 pl-2", titlestyle: "", bgstyle3: "w-4/5 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle: "" }} />
          <InputContainer type='detail'>
            <div className='w-2/5 pl-2'>
              <Label name='Ngân quỹ' />
            </div>
            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
              <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline00`}
                type="textarea" value={BHItem.Name} />
            </div>
          </InputContainer> */}
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hoạt chất' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                type="textarea" value={BHItem.Description2} />
          </div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hàm lượng/Nồng độ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end w-full`} id={`inline02`}
              type="textarea" value={BHItem.Durability} />
          </div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Quy cách' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.Description} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngành hàng' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ItemCategoryCode} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm dược lý' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.Class} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm KSĐB' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.SubGroupCode} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Thuốc kê đơn(Rx)' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.Type) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Dạng bào chế' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ProductGroupCode} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm kho' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ItemGroup1} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm NCC' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ItemGroup3} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Phân loại NCC' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ItemGroup4} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm HH Chính Sách' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ItemGroup7} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer> */}
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhà SX' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end w-full`} id={`inline04`}
              type="textarea" value={BHItem.ManufacturerCode} />
          </div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Xuất xứ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.FManufactor} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên NSX' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.FManufactorName} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer> */}
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='NCC chính' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end w-full`} id={`inline03`}
              type="textarea" value={BHItem.VendorNo} />
          </div></InputContainer>
          {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên NCC' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.FVendor} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer> */}
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='ĐVT' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.BaseUnitofMeasure} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='ĐVT bán' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.SalesUnitofMeasure} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='ĐVT mua' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.PurchUnitofMeasure} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá vốn' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.UnitCost, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá bán buôn' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.UnitPrice, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá bán lẻ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.UnitPrice1, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá mua gần nhất' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.StandardCost, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá mua sau CK' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.DutyUnitConversion, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá mua sau VAT' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.IngredientWeight, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giá bán theo NCC' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.UnitListPrice, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Áp giá bán theo NCC' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.FlushingMethod) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Cộng giá bán lẻ(%)' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.ParValueofConv, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Cộng giá bán buôn(%)' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.Profit, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm CK' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.ItemGroup5} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm VAT' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.VATProdPostingGroup} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm định khoản' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.InventoryPostingGroup} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='HH Không số lô/HSD' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.OrderTrackingPolicy) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số đăng ký' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.VisaIssuedNo} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên hàng hóa(Cũ)' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end w-full`} id={`inline03`}
              type="textarea" value={BHItem.Name3} />
          </div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã cũ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.No3} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Không nhập-xuất kho' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.Nonstock) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Không kiểm tồn kho' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.InventoryValueZero) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Website/DMS' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.OnWeb) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hạn mức tồn' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-end'><Label name={AccessData.FormatCurrency(BHItem.MinimumOrderQuantity, 0, ",")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Khóa' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end self-start'>
            {parseInt(BHItem.Blocked) === 1 ? (<IoMdCheckbox className="" size={20} color="#1c00d4" />) : <></>}</div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='BarCode' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.No2} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Thành phẩm' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.SymbolItem} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng Thái' /></div>
            <div className={`w-3/5 border-[#d6d6d6] border-b-[1px]`}>
              <Label name={BHItem.StatusName} className={`text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end ${parseInt(BHItem.Status) === 404 ? "BoxSt404" :
                (parseInt(BHItem.Status) === 100 ? "BoxSt100" : ((parseInt(BHItem.Status) === 2 || parseInt(BHItem.Status) === 3 || parseInt(BHItem.Status) === 4 ||
                  parseInt(BHItem.Status) === 5 || parseInt(BHItem.Status) === 6 || parseInt(BHItem.Status) === 7 || parseInt(BHItem.Status) === 8 ||
                  parseInt(BHItem.Status) === 9 ? "BoxSt2" : (parseInt(BHItem.Status) === 104 ? "BoxSt404" : (parseInt(BHItem.Status) === 105 ? "BoxSt105" : (""))))))}`} />
            </div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Người tạo' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.LoginID} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày tạo' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={moment(BHItem.PostingDate).format("DD/MM/yyyy")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Người cập nhật' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.LastUserModified} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày cập nhật' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={moment(BHItem.LastDateModified).format("DD/MM/yyyy HH:mm:ss")} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer>
          
          {/* <RowInput valueinput={BHItem.SearchName} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 0, kind: "textarea", id: "RowInput01", mode: "", title: "Search Name:", bgstyle1: "flex md:items-end mb-2 w-1/2 py-1 max-md:w-full", bgstyle2: "w-1/5 pl-2", titlestyle: "", bgstyle3: "w-4/5 border-[#d6d6d6] border-b-[1px] bg-white", inputstyle: "" }} /> */}
          {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Search Name' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label name={BHItem.SearchName} className='text-[13px] block md:mb-0 pr-1 pl-1 min-h-8 content-end' /></div></InputContainer> */}
        </div>

      </>
    )
}

export default GetDetailItem;