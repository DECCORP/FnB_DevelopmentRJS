import {FaPlus} from "react-icons/fa6";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import RowInput from "../../Views/RowInput/RowInput";
import { useAppContext } from "../../../Context/AppProvider";

function DiscountNormAddNew({ 
  GetListItem,
  Page,
  //listDef,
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
    
  const [No, setNo] = useState('');
  const [CampaignNo] = useState(AccessData.IsDBNULL(docNo,""));
  const [SalesOffPercent, setSalesOffPercent] = useState(0);
  const [MinTurnover, setMinTurnover] = useState(0);
  const [MaxTurnover, setMaxTurnover] = useState(0);
  //const [DiscountPercent, setDiscountPercent] = useState(0);
  const [Type, setType] = useState(0);
  const [GifCode, setGifCode] = useState('');
  const [UnitofMeasure, setUnitofMeasure] = useState('');
  const [QuantityGroup, setQuantityGroup] = useState(0);
  const [ContractProgressPer, setContractProgressPer] = useState(0);
  // const [RowID,setRowID]=useState(0);
  // const [SalesOffHold,setSalesOffHold]=useState(0);
  // const [Status,setStatus]=useState(0);
  // const [CampaginNo,setCampaginNo]=useState('');
  // const [MinimumAmount,setMinimumAmount]=useState(0);
  // const [Saleoffhold,setSaleoffhold]=useState('');
  // const [Saleoffpercent,setSaleoffpercent]=useState(0);
  // const [Block,setBlock]=useState(0);
  // const [ContractComplete,setContractComplete]=useState(0);
  // const [RewardCompletePer,setRewardCompletePer]=useState(0);
  // const [SalesoffMonth,setSalesoffMonth]=useState(0);
  // const [DiscountAmount,setDiscountAmount]=useState(0);
  // const [LocationCode,setLocationCode]=useState('');
  // const [BeginDate,setBeginDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
  // const [EndDate,setEndDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
  const { setLoading, setNotic } = useAppContext();
  const ResetValueColumnState = async () => {
    setNo('');
    //setCampaignNo(docNo);
    setSalesOffPercent(0);
    setMinTurnover(0);
    setMaxTurnover(0);
    setType(0);
    setGifCode('');
    setUnitofMeasure('');
    setQuantityGroup(0);
    setContractProgressPer(0);
    
    setListItemUOM([]);
    // setRowID(0);
    //setDiscountPercent(0);
    // setSalesOffHold(0);
    // setStatus(0);
    // setCampaginNo('');
    // setMinimumAmount(0);
    // setSaleoffhold('');
    // setSaleoffpercent(0);
    // setBlock(0);
    // setContractComplete(0);
    // setRewardCompletePer(0);
    // setSalesoffMonth(0);
    // setDiscountAmount(0);
    // setLocationCode('');
    // setBeginDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // setEndDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));

  }

  const HandlerRowInputChange = (value, type, item) => {
    if (parseInt(type) === 2) { setNo(AccessData.IsDBNULL(value, '')); }
    //else if (parseInt(type) === 3) { setCampaignNo(AccessData.IsDBNULL(value, '')); }
    else if (parseInt(type) === 4) { setSalesOffPercent(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 5) { setMinTurnover(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 6) { setMaxTurnover(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 8) { setType(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 9) { 
      if(Type===0)//Group
      {
        setGifCode(AccessData.IsDBNULL(value, ''));
        setUnitofMeasure("");
        setContractProgressPer(0);
        setListItemUOM([]);
      }else if(Type===1){//Item
        if(item){
          let t= item.item;
          if(t){
            let v = AccessData.IsDBNULL(value, '');
            setGifCode(v);
            let UOM = AccessData.IsDBNULL(t.SalesUnitofMeasure, '');
            setUnitofMeasure(UOM);
            (async () => {
              await GetListItemUOM(v);
            })();
          }
        }        
        setQuantityGroup(0);
      }
       
    }
    else if (parseInt(type) === 10) { setUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    else if (parseInt(type) === 11) { setQuantityGroup(AccessData.IsDBNULL(value, 0)); }
    else if (parseInt(type) === 12) { setContractProgressPer(AccessData.IsDBNULL(value, 0)); }
    // else if(parseInt(type)===13){setRowID(AccessData.IsDBNULL(value,0));}
    //else if (parseInt(type) === 7) { setDiscountPercent(AccessData.IsDBNULL(value, 0)); }
    // else if(parseInt(type)===14){setSalesOffHold(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===15){setStatus(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===16){setCampaginNo(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===17){setMinimumAmount(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===18){setSaleoffhold(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===19){setSaleoffpercent(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===20){setBlock(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===21){setContractComplete(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===22){setRewardCompletePer(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===23){setSalesoffMonth(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===24){setDiscountAmount(AccessData.IsDBNULL(value,0));}
    // else if(parseInt(type)===25){setLocationCode(AccessData.IsDBNULL(value,''));}
    // else if(parseInt(type)===26){setBeginDate(moment(value).format('yyyy-MM-DD HH:mm'));}
    // else if(parseInt(type)===27){setEndDate(moment(value).format('yyyy-MM-DD HH:mm'));}

  }
  const [ListType, setListType] = useState([]);
  const GetListDataInt = async () => {
    let strSQL = `
        SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] FROM [DataIntLookup]
        WHERE [YourReference] = N'typeDiscountNorm' AND [Type]= 60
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

  const handleClear = async () => {
    ResetValueColumnState();
  };

  const tb = "Discount Norm";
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
    else if (MinTurnover <= 0 && MaxTurnover <= 0) {
      setNotic({
        result: "error",
        message: "Doanh số tiểu thiểu và tối đa đều nhỏ hơn 1\r\n",
      });
      setLoading(false);
      return;
    }
    else if (SalesOffPercent <= 0 && QuantityGroup <= 0 && ContractProgressPer <= 0) {
      setNotic({
        result: "error",
        message: "% giảm giá và số lượng nhóm quà tặng và số lượng quà tặng nhỏ hơn 1\r\n",
      });
      setLoading(false);
      return;
    }
    else {
      let sql = colI.value[0];
      sql = sql.replaceAll('_0No_0_', AccessData.IsDBNULL(No, ''));
      sql = sql.replaceAll('_0Campaign No_0_', AccessData.IsDBNULL(CampaignNo, ''));
      sql = sql.replaceAll('_0Sales Off Percent0_', AccessData.IsDBNULL(SalesOffPercent, 0));
      sql = sql.replaceAll('_0Min Turnover0_', AccessData.IsDBNULL(MinTurnover, 0));
      sql = sql.replaceAll('_0Max Turnover0_', AccessData.IsDBNULL(MaxTurnover, 0));
      sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
      sql = sql.replaceAll('_0Gif Code0_', AccessData.IsDBNULL(GifCode, ''));
      sql = sql.replaceAll('_0Unit of Measure0_', AccessData.IsDBNULL(UnitofMeasure, ''));
      sql = sql.replaceAll('_0Quantity Group0_', AccessData.IsDBNULL(QuantityGroup, 0));
      sql = sql.replaceAll('_0Contract_Progress%0_', AccessData.IsDBNULL(ContractProgressPer, 0));
      // sql = sql.replaceAll('_0RowID0_',AccessData.IsDBNULL(RowID,0));
      // sql = sql.replaceAll('_0Sales Off Hold0_',AccessData.IsDBNULL(SalesOffHold,0));
      // sql = sql.replaceAll('_0Status0_',AccessData.IsDBNULL(Status,0));
      // sql = sql.replaceAll('_0Campagin No_0_',AccessData.IsDBNULL(CampaginNo,''));
      // sql = sql.replaceAll('_0Minimum Amount0_',AccessData.IsDBNULL(MinimumAmount,0));
      // sql = sql.replaceAll('_0Sale off hold0_',AccessData.IsDBNULL(Saleoffhold,''));
      // sql = sql.replaceAll('_0Sale off percent0_',AccessData.IsDBNULL(Saleoffpercent,0));
      // sql = sql.replaceAll('_0Block0_',AccessData.IsDBNULL(Block,0));
      // sql = sql.replaceAll('_0Contract_Complete0_',AccessData.IsDBNULL(ContractComplete,0));
      // sql = sql.replaceAll('_0Reward_Complete%0_',AccessData.IsDBNULL(RewardCompletePer,0));
      // sql = sql.replaceAll('_0Sales off Month0_',AccessData.IsDBNULL(SalesoffMonth,0));
      // sql = sql.replaceAll('_0Discount Amount0_',AccessData.IsDBNULL(DiscountAmount,0));
      // sql = sql.replaceAll('_0Location Code0_',AccessData.IsDBNULL(LocationCode,''));
      // sql = sql.replaceAll('_0Begin Date0_',moment(BeginDate).format('yyyy-MM-DD HH:mm'));
      // sql = sql.replaceAll('_0End Date0_',moment(EndDate).format('yyyy-MM-DD HH:mm'));
      // sql = sql.replaceAll('_0Discount Percent0_', AccessData.IsDBNULL(DiscountPercent, 0));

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
    setLoading(false);
  };


  const [colI, setColI] = useState([]);
  useEffect(() => {
    (async () => {
      await GetListDataInt();
      let OSc = " AND v.[VAT Bus_ Posting Group] = N'NOIDIA' ";
      let h = await AccessData.GetListItem(idsql, pwsql, OSc);
      if (h) {
          let l = h.value[0];
          setListGift(l);
      }
      await GetListGiftGroup();

      let strI = "[No_],[Campaign No_],[Sales Off Percent],[Min Turnover],[Max Turnover],[Type],[Gif Code],[Unit of Measure],[Quantity Group],[Contract_Progress%]";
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
              <RowInput valueinput={No} List={null} type={0} params={{type: 2, kind: 'input', id: 'RowI2', mode: '',  
                title: 'Thứ tự',require:" (*)", bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={SalesOffPercent} List={null} type={0} params={{type: 4, kind: 'decimal', id: 'RowI4', mode: '', 
                title: 'Giảm giá (%)', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={MinTurnover} List={null} type={0} params={{type: 5, kind: 'decimal', id: 'RowI5', mode: '', 
                title: 'Doanh số tối thiểu',require:" (*)", bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={MaxTurnover} List={null} type={0} params={{type: 6, kind: 'decimal', id: 'RowI6', mode: '', 
                title: 'Doanh số tối đa',require:" (*)", bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={Type} List={ListType} type={0} params={{type: 8, kind: 'select', id: 'RowI8', mode: '', 
                title: 'Loại quà tặng', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	
              <RowInput valueinput={GifCode} List={Type===0?ListGiftGroup:(Type===1?ListGift:null)} type={0} params={{type: 9, kind: 'selectwitem', id: 'RowI9', mode: '', allowClear:true,showSearch:true, 
                title: 'Mã quà tặng', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
              {Type===0?
                <div className='flex items-center mb-2 w-full'>	
                  <RowInput valueinput={QuantityGroup} List={null} type={0} params={{type: 11, kind: 'int', id: 'RowI11', mode: '', 
                    title: 'Slg nhóm quà tặng', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
              :<></>}
              {Type===1?
              <>
                <div className='flex items-center mb-2 w-full'>	
                  <RowInput valueinput={UnitofMeasure} List={ListItemUOM} type={0} params={{type: 10, kind: 'selectwitem', id: 'RowI10', mode: '', allowClear:true,  
                    title: 'ĐVT', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
                <div className='flex items-center mb-2 w-full'>	
                  <RowInput valueinput={ContractProgressPer} List={null} type={0} params={{type: 12, kind: 'decimal', id: 'RowI12', mode: '', 
                    title: 'Slg quà tặng', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
              </>
            :<></>}
            <>
            {/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DiscountPercent} List={null} type={0} params={{type: 7, kind: 'decimal', id: 'RowI7', mode: '', 
              title: 'Discount Percent', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CampaignNo} List={null} type={0} params={{type: 3, kind: 'input', id: 'RowI3', mode: '', 
              title: 'Campaign No_', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{type: 13, kind: 'int', id: 'RowI13', mode: '', title: 'RowID', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesOffHold} List={null} type={0} params={{type: 14, kind: 'decimal', id: 'RowI14', mode: '', title: 'Sales Off Hold', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{type: 15, kind: 'int', id: 'RowI15', mode: '', title: 'Status', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CampaginNo} List={null} type={0} params={{type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'Campagin No_', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={MinimumAmount} List={null} type={0} params={{type: 17, kind: 'decimal', id: 'RowI17', mode: '', title: 'Minimum Amount', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Saleoffhold} List={null} type={0} params={{type: 18, kind: 'input', id: 'RowI18', mode: '', title: 'Sale off hold', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Saleoffpercent} List={null} type={0} params={{type: 19, kind: 'decimal', id: 'RowI19', mode: '', title: 'Sale off percent', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Block} List={null} type={0} params={{type: 20, kind: 'int', id: 'RowI20', mode: '', title: 'Block', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ContractComplete} List={null} type={0} params={{type: 21, kind: 'decimal', id: 'RowI21', mode: '', title: 'Contract_Complete', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RewardCompletePer} List={null} type={0} params={{type: 22, kind: 'decimal', id: 'RowI22', mode: '', title: 'Reward_Complete%', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesoffMonth} List={null} type={0} params={{type: 23, kind: 'decimal', id: 'RowI23', mode: '', title: 'Sales off Month', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DiscountAmount} List={null} type={0} params={{type: 24, kind: 'decimal', id: 'RowI24', mode: '', title: 'Discount Amount', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LocationCode} List={null} type={0} params={{type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Location Code', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BeginDate} List={null} type={0} params={{type: 26, kind: 'datetime', id: 'RowI26', mode: '', title: 'Begin Date', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={EndDate} List={null} type={0} params={{type: 27, kind: 'datetime', id: 'RowI27', mode: '', title: 'End Date', bgstyle1: 'flex max-[599px]:flex-row max-[599px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full', bgstyle3: 'w-3/4 px-1 max-[599px]:w-full', borderfull: 'border rounded-md' }} HandlerChange={HandlerRowInputChange} /></div> */}
            </>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default DiscountNormAddNew;
