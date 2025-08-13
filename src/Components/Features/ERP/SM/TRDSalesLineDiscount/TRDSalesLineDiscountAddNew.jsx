import {FaPlus} from "react-icons/fa6";
import { IoMdCheckbox } from "react-icons/io";
import {MdOutlineCheckBoxOutlineBlank} from "react-icons/md";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import RowInput from "../../../../Views/RowInput/RowInput";
import { useAppContext } from "../../../../../Context/AppProvider";

function TRDSalesLineDiscountAddNew({ 
  GetListItem,
  Page,
  listSalesLineDiscount,
  docNo,
  // block,
  // itemSelect,
  // ResetValueColumn 
}) {

    const location = useLocation();
    const {
      id: idsql,
      pw: pwsql,
      //UserID: userID,
      // ResponsibilityCenter: resOrder,
      // SourceCode: srcOrder,
    } = location.state.params.tb[0];

  const [CampaignNo] = useState(AccessData.IsDBNULL(docNo,""));

  const { setLoading, setNotic } = useAppContext();
  const ResetValueColumnState = async () => {
    setItemCode('');
    setMinimumQuantity(0);
    setUnitofMeasureCode('');
    setGifType(0);
    setGifCode('');
    setGifQuantity(0);
    setGifUOM('');
    setLineDiscountPer(0);
    setcombo(0);
    setSalesCode(docNo);
    // setInventoryType(0);
    // setSalesType(0);
    // setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // setCurrencyCode('');
    // setVariantCode('');
    // setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // setMinTurnOver(0);
    // setCommissionPer(0);
    // setTurnOver(0);
    // setGifLocation('');
    // setMinimumAmount(0);
    // setLocationCode('');
    // setResponsibilityCenter('');
    // setSourceCode('');
    // setNo('');
    // setQtyperUnitofMeasure(0);
    // setRowID(0);

  }

  const HandlerRowInputChange = (value, type, item) => {
    if (parseInt(type) === 2) { 
      if(item){
        let t= item.item;
        if(t){
          let v = AccessData.IsDBNULL(value, '');
          setItemCode(v);
          let UOM = AccessData.IsDBNULL(t.SalesUnitofMeasure, '');
          setUnitofMeasureCode(UOM);
          (async () => {
            await GetListItemUOM(v);
          })();
        }
      }        
    }
    else if (parseInt(type) === 3) { setMinimumQuantity(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 4) { setUnitofMeasureCode(AccessData.IsDBNULL(value, '')); }
    else if (parseInt(type) === 5) { 
      setGifType(AccessData.IsDBNULL(value, 0)); 
      setGifCode("");
      setGifQuantity(0);
      setGifUOM("");
    }
    else if (parseInt(type) === 6) { 
      let v = AccessData.IsDBNULL(value, '');
      setGifCode(v); 
      if(GifType===0){
        setGifUOM("");
      }else if(GifType===1){
        if(item){
          let t= item.item;
          if(t){
            let UOM = AccessData.IsDBNULL(t.SalesUnitofMeasure, '');
            setGifUOM(UOM);
            (async () => {
              await GetListGiftUOM(v);
            })();
          }
        } 
      }
    }
    else if (parseInt(type) === 7) { setGifQuantity(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 8) { setGifUOM(AccessData.IsDBNULL(value, '')); }
    else if (parseInt(type) === 9) { setLineDiscountPer(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 10) { 
      let t = parseInt(AccessData.IsDBNULL(value, 0));
      if (t === 1) {
        t = 0;
      } else if (t === 0) {
        t = 1;
      }
      setcombo(t); 
    }
    // else if(parseInt(type)===11){setInventoryType(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===12){setSalesType(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===13){setSalesCode(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===14){setStartingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
    // else if(parseInt(type)===15){setCurrencyCode(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===16){setVariantCode(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===17){setEndingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
    // else if(parseInt(type)===18){setMinTurnOver(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===19){setCommissionPer(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===20){setTurnOver(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===21){setGifLocation(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===22){setMinimumAmount(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===23){setLocationCode(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===24){setResponsibilityCenter(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===25){setSourceCode(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===26){setNo(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===27){setQtyperUnitofMeasure(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===28){setRowID(AccessData.IsDBNULL(value,0));}



  }
  const [ListType, setListType] = useState([]);
  const GetListDataInt = async () => {
    let strSQL = `
        SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] FROM [DataIntLookup]
        WHERE [YourReference] = N'giftype' AND [Type]= 62
        ORDER BY [YourReference],[Type],[Code],[RowID]`;

    let h = null;
    h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      if (list) {
        const ListData = list.map((item) => ({
          label: item.Code + " " + item.Description,
          value: parseInt(item.Code),
          item: item
        }));
        setListType(ListData);
      }
    }
  }
  const [ListGift, setListGift] = useState([]);
  const [ListGiftGroup, setListGiftGroup] = useState([]);
  const GetListGiftGroup = async () => {
    let strSQL = `
        SELECT [Code] [No],[Description] [Name] FROM [Gif Group]
        WHERE [Blocked] = 0
        ORDER BY [Code]
        `;

    let h = null;
    h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      if (list) {
        const ListData = list.map((item) => ({
          label: item.Name + " " + item.No,
          value: item.No,
        }));
        setListGiftGroup(ListData);
      }
    }
  }
  const [ListItemUOM, setListItemUOM] = useState([]);
    const GetListItemUOM = async (itemno) =>{
      let l = await AccessData.GetListListUnitItem(idsql,pwsql,`AND i.[Item No_]= N'${itemno}'`);
      if(l){
          setListItemUOM(l.value[0]);
      }
    }
    const [ListGiftUOM, setListGiftUOM] = useState([]);
    const GetListGiftUOM = async (itemno) =>{
      let l = await AccessData.GetListListUnitItem(idsql,pwsql,`AND i.[Item No_]= N'${itemno}'`);
      if(l){
        setListGiftUOM(l.value[0]);
      }
    }

    const [ItemCode,setItemCode]=useState('');
    const [MinimumQuantity,setMinimumQuantity]=useState(0);
    const [UnitofMeasureCode,setUnitofMeasureCode]=useState('');
    const [GifType,setGifType]=useState(0);
    const [GifCode,setGifCode]=useState('');
    const [GifQuantity,setGifQuantity]=useState(0);
    const [GifUOM,setGifUOM]=useState('');
    const [LineDiscountPer,setLineDiscountPer]=useState(0);
    const [combo,setcombo]=useState(0);
    const [SalesCode,setSalesCode]=useState('');
    // const [InventoryType,setInventoryType]=useState(0);
    // const [SalesType,setSalesType]=useState(0);
    // const [StartingDate,setStartingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [CurrencyCode,setCurrencyCode]=useState('');
    // const [VariantCode,setVariantCode]=useState('');
    // const [EndingDate,setEndingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [MinTurnOver,setMinTurnOver]=useState(0);
    // const [CommissionPer,setCommissionPer]=useState(0);
    // const [TurnOver,setTurnOver]=useState(0);
    // const [GifLocation,setGifLocation]=useState('');
    // const [MinimumAmount,setMinimumAmount]=useState(0);
    // const [LocationCode,setLocationCode]=useState('');
    // const [ResponsibilityCenter,setResponsibilityCenter]=useState('');
    // const [SourceCode,setSourceCode]=useState('');
    // const [No,setNo]=useState('');
    // const [QtyperUnitofMeasure,setQtyperUnitofMeasure]=useState(0);
    // const [RowID,setRowID]=useState(0);
    



  const handleClear = async () => {
    ResetValueColumnState();
  };

  const tb = "Sales Line Discount";
  const handleSubmit = async () => {
    setLoading(true);
    if (CampaignNo === "") {
      setNotic({
        result: "error",
        message: "Mã CTKM rỗng\r\n",
      });
      setLoading(false);
      return;
    }  
    else if (ItemCode === "") {
      setNotic({
        result: "error",
        message: "Mã hàng hóa khuyến mãi rỗng\r\n",
      });
      setLoading(false);
      return;
    } 
    else if (UnitofMeasureCode === "") {
      setNotic({
        result: "error",
        message: "Đơn vị tính hàng hóa khuyến mãi rỗng\r\n",
      });
      setLoading(false);
      return;
    } 
    else if (parseInt(MinimumQuantity) < 1) {
      setNotic({
        result: "error",
        message: "Số lượng hàng hóa khuyến mãi tối thiểu < 1\r\n",
      });
      setLoading(false);
      return;
    } 
    else if (GifType===1 && GifCode!==""&& UnitofMeasureCode === "") {
      setNotic({
        result: "error",
        message: "Đơn vị tính quà tặng rỗng\r\n",
      });
      setLoading(false);
      return;
    } 
    else {
      let ic = AccessData.IsDBNULL(ItemCode, '');
      if (listSalesLineDiscount) {
        const newData = listSalesLineDiscount.filter((item) => {
          if(item.ItemCode === ic){
            return item.ItemCode;
          }          
        });
        if (newData && parseInt(newData.lenght) > 0) {
          if (parseInt(AccessData.IsDBNULL(newData[0].RowID)) > 0) {
            setNotic({
              result: "error",
              message: "Mã hàng hóa khuyễn mãi " + ic + " đã tồn tại không thể cập nhật\r\n",
            });
            setLoading(false);
            return;
          }
        } 
        let sql = colI.value[0];
        sql = sql.replaceAll('_0Item Code0_', ic);
        sql = sql.replaceAll('_0Minimum Quantity0_', AccessData.IsDBNULL(MinimumQuantity, 0));
        sql = sql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(UnitofMeasureCode, ''));
        sql = sql.replaceAll('_0Gif Type0_', AccessData.IsDBNULL(GifType, 0));
        sql = sql.replaceAll('_0Gif Code0_', AccessData.IsDBNULL(GifCode, ''));
        sql = sql.replaceAll('_0Gif Quantity0_', AccessData.IsDBNULL(GifQuantity, 0));
        sql = sql.replaceAll('_0Gif UOM0_', AccessData.IsDBNULL(GifUOM, ''));
        sql = sql.replaceAll('_0Line Discount %0_', AccessData.IsDBNULL(LineDiscountPer, 0));
        sql = sql.replaceAll('_0combo0_', AccessData.IsDBNULL(combo, 0));
        sql = sql.replaceAll('_0Sales Code0_', AccessData.IsDBNULL(SalesCode, ''));

        let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
        if (pC.value[0].toString() === "success") {
          await GetListItem(Page, docNo);
          setNotic({
            result: "success",
            message: "Thành công",
          });
          handleClear();
          setLoading(false);
          //return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setLoading(false);
        }
      }
    }
    setLoading(false);
  };
  


  const [colI, setColI] = useState([]);
  useEffect(() => {
    (async () => {      
      setSalesCode(docNo);
      await GetListDataInt();
      let OSc = " AND v.[VAT Bus_ Posting Group] = N'NOIDIA' ";
      let h = await AccessData.GetListItem(idsql, pwsql, OSc);
      if (h) {
          let l = h.value[0];
          setListGift(l);
      }
      await GetListGiftGroup();

      let strI = ",[Item Code],[Minimum Quantity],[Unit of Measure Code],[Gif Type],[Gif Code],[Gif Quantity],[Gif UOM],[Line Discount %],[combo],[Sales Code]";
      let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, tb, strI);
      setColI(I);
    })();
  }, []);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-discount-norm"
        />
        <Modal.Body
          name="add-discount-norm"
          title={`Thêm mới dữ liệu #${CampaignNo}`}
          closeBtn titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={ItemCode} List={ListGift} type={0} params={{ type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', title: 'Hàng hóa KM',require:" (*)",allowClear:true,showSearch:true, bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={MinimumQuantity} List={null} type={0} params={{ type: 3, kind: 'decimal', id: 'RowI3', mode: '', title: 'Slg tối thiểu',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={UnitofMeasureCode} List={ListItemUOM} type={0} params={{ type: 4, kind: 'select', id: 'RowI4', mode: '', title: 'ĐVT',require:" (*)",allowClear:true,showSearch:true, bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={GifType} List={ListType} type={0} params={{ type: 5, kind: 'select', id: 'RowI5', mode: '', title: 'Loại quà tặng', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={GifCode} List={GifType===1?ListGift:(GifType===0?ListGiftGroup:(null))} type={0} params={{ type: 6, kind: 'selectwitem', id: 'RowI6', mode: '', title: 'Quà tặng',allowClear:true,showSearch:true, bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={GifQuantity} List={null} type={0} params={{ type: 7, kind: 'decimal', id: 'RowI7', mode: '', title: 'Slg quà tặng', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={GifUOM} List={ListGiftUOM} type={0} params={{ type: 8, kind: 'select', id: 'RowI8', mode: '', title: 'ĐVT quà tặng',allowClear:true,showSearch:true, bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={LineDiscountPer} List={null} type={0} params={{ type: 9, kind: 'decimal', id: 'RowI9', mode: '', title: 'Giảm giá (%)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <div className="w-1/4 max-[450px]:w-full px-1">
                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">{'Combo'}</label>
              </div>
              <div className="w-3/4 max-[450px]:w-full">
                {parseInt(combo) === 1 ? (
                  <IoMdCheckbox size={20} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(combo, 10, null); }} />
                ) : (
                  <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(combo, 10, null); }} />
                )}
              </div>
            </div>
            <>{/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InventoryType} List={null} type={0} params={{ type: 11, kind: 'int', id: 'RowI11', mode: '', title: 'Inventory Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesType} List={null} type={0} params={{ type: 12, kind: 'int', id: 'RowI12', mode: '', title: 'Sales Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesCode} List={null} type={0} params={{ type: 13, kind: 'input', id: 'RowI13', mode: '', title: 'Sales Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StartingDate} List={null} type={0} params={{ type: 14, kind: 'datetime', id: 'RowI14', mode: '', title: 'Starting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ type: 15, kind: 'input', id: 'RowI15', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VariantCode} List={null} type={0} params={{ type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'Variant Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={EndingDate} List={null} type={0} params={{ type: 17, kind: 'datetime', id: 'RowI17', mode: '', title: 'Ending Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={MinTurnOver} List={null} type={0} params={{ type: 18, kind: 'decimal', id: 'RowI18', mode: '', title: 'Min TurnOver', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CommissionPer} List={null} type={0} params={{ type: 19, kind: 'decimal', id: 'RowI19', mode: '', title: 'Commission %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TurnOver} List={null} type={0} params={{ type: 20, kind: 'decimal', id: 'RowI20', mode: '', title: 'TurnOver', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GifLocation} List={null} type={0} params={{ type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Gif Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={MinimumAmount} List={null} type={0} params={{ type: 22, kind: 'decimal', id: 'RowI22', mode: '', title: 'Minimum Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LocationCode} List={null} type={0} params={{ type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ type: 24, kind: 'input', id: 'RowI24', mode: '', title: 'Responsibility Center', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Source Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ type: 26, kind: 'input', id: 'RowI26', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{ type: 27, kind: 'decimal', id: 'RowI27', mode: '', title: 'Qty_ per Unit of Measure', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ type: 28, kind: 'int', id: 'RowI28', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div> */}
            </>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default TRDSalesLineDiscountAddNew;
