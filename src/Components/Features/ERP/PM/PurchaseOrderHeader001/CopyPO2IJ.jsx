// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
// import Button from "../../../../Views/Button/Button";
import { GrClose } from "react-icons/gr";
import { useEffect, useState } from 'react';
import { debounce } from "lodash";
import moment from "moment";
import RowInput from "../../../../Views/RowInput/RowInput";
import { IoPaperPlaneOutline } from "react-icons/io5";
import { strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";
function CopyPO2IJ({itemSelect,listParent, GetListParent, ReloadDataSelected, PageP, Type }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  const n = moment(new Date()).format('YYYY-MM-DD');
  const [param, setParam] = useState({
    FLocationCode: "",
    FLocationName: "",
    FVendorNo: "",
    FVendorName: "",
    FDocumentNo: "",
    FCrossReferenceNo: "",
    FDescription: "",
    FPostingDate: n,
  });
  const ResetColumnValue = async () => {
    setParam((pre) => ({
      ...pre,
      FLocationCode: AccessData.IsDBNULL(itemSelect.LocationCode, ""),
      FLocationName: AccessData.IsDBNULL(itemSelect.LocationName, ""),
      FVendorNo: AccessData.IsDBNULL(itemSelect.BuyfromVendorNo, ""),
      FVendorName: AccessData.IsDBNULL(itemSelect.VendorName, ""),
      FDocumentNo: AccessData.IsDBNULL(itemSelect.DocumentNo, ""),
      FCrossReferenceNo: AccessData.IsDBNULL(itemSelect.CrossReferenceNo, ""),
      FDescription: AccessData.IsDBNULL(itemSelect.Description, ""),
      FPostingDate: moment(itemSelect.RequestedReceiptDate).format('YYYY-MM-DD'),
    }));
    setListDef(listParent);
  }
  const [pModal, setPModal] = useState({
    showModal: false,
    typeModal: "",
    typeWModal: "",
    titleModal: "",
    contentModal: "",
    itemModal: null,
  });
  
  const OpenModal = async (type, title, content, typeW, item) => {
    if (type !== "d") {
      setPModal((pre) => ({
        ...pre,
        showModal: true,
        typeModal: type,
        typeWModal: typeW.toLowerCase(),
        titleModal: title,
        contentModal: content,
        itemModal: item,
      }));
    }
  }
  const CloseModal = () => {
    setPModal((pre) => ({
      ...pre,
      showModal: false,
      typeModal: "",
      typeWModal: "",
      titleModal: "",
      contentModal: "",
      itemModal: null,
  }));
  }
  const ReturnModal = () => {
    if (pModal.typeModal === 1) {
      return (
        <div className="modaldiv3">
          <div className={`headerModal ${pModal.typeWModal === 'e' ? ("bg-[#ff0000]") : (pModal.typeWModal === 'w' ? ("bg-[#fab237]") : (pModal.typeWModal === 's' ? ("bg-[#02ad24]") : (pModal.typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
            <h3 className={`text-lg max-[700px]:text-sm font-bold ${pModal.typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{pModal.titleModal}</h3>
            <button className="btnCloseModal"
              onClick={() => { CloseModal(); }}><GrClose size={18} color={pModal.typeWModal !== '' ? ("#fff") : ("#787878")} />
            </button>
          </div>
          <div className="relative flex h-[calc(100vh-120px)] overflow-x-auto py-3 items-start justify-start w-[calc(100vw-10px)] flex-wrap px-1">
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full'>
              <RowInput valueinput={param.FDocumentNo} List={null} type={0} params={{
                readOnly: true, showSearch: false, allowClear: false, type: 1, kind: "textarea", id: "FFRowInput1", mode: "",
                title: "Số đơn hàng", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} />
              <RowInput valueinput={param.FVendorNo + " " + param.FVendorName} List={null} type={0} params={{
                readOnly: true, showSearch: false, allowClear: false, type: 1, kind: "textarea", id: "FFRowInput1", mode: "",
                title: "Nhà cung cấp", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }}/>
              <RowInput valueinput={param.FLocationCode + " " +param.FLocationName} List={null} type={0} params={{
                readOnly: true, showSearch: false, allowClear: false, type: 4, kind: "textarea", id: "FFRowInput4", mode: "",
                title: "Kho nhập", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }}/>
              <RowInput valueinput={param.FPostingDate} List={null} type={0} params={{
                readOnly: true, showSearch: false, allowClear: false, type: 3, kind: "date", id: "FFRowInput3", mode: "",
                title: "Ngày nhập kho", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }}/>
              <RowInput valueinput={param.FCrossReferenceNo} List={null} type={0} params={{
                readOnly: true, showSearch: false, allowClear: false, type: 1, kind: "textarea", id: "FFRowInput1", mode: "",
                title: "Số yêu cầu", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} />
              <RowInput valueinput={param.FDescription} List={null} type={0} params={{
                readOnly: true, showSearch: false, allowClear: false, type: 6, kind: "textarea", id: "FFRowInput5", mode: "",
                title: "Ghi chú", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }}/>
            </div>
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full h-[calc(100vh-280px)] overflow-auto'>
              <table className="w-full table-auto">
                <thead className="sticky top-0">
                  <tr>
                    <th className='colnowrap'></th>
                    <th className='colnowrap'>Mã hàng</th>
                    <th className='colnowrap'>Tên hàng hóa</th>
                    <th className='colnowrap'>Loại</th>
                    <th className='colnowrap'>ĐVT</th>
                    <th className='colnowrap'>Số lượng</th>
                    <th className='colnowrap'>Slg đã tạo</th>
                    <th className='colnowrap'>Slg tạo phiếu</th>
                  </tr>
                </thead>
                <tbody>
                  {listDef &&
                    listDef.map((item, i) => {
                      let cs = '';
                      let DocType = AccessData.IsDBNULL(item.DocumentType, 0);
                      let DesType = "";
                      for (let i = 0; i < ListDocumentType.length; i++) {
                        if (parseInt(ListDocumentType[i].value) === parseInt(DocType)) {
                          DesType = ListDocumentType[i].label;
                          break;
                        }
                      }
                      let QuantityReceived = parseFloat(item.QuantityReceived);
                      let Quantity = parseFloat(item.Quantity);
                      let rq = Quantity - QuantityReceived;
                      if (Quantity > QuantityReceived && item.DocumentNo === param.FDocumentNo && item.CrossReferenceNo===param.FCrossReferenceNo) {
                        return (
                          <tr className={`${cs} `} key={i} onClick={() => { }}>
                            <td className={`w-10 min-w-10`}>{i + 1}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.No, '')}</td>
                            <td className='colnowrap'>{AccessData.IsDBNULL(item.ItemName, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(DesType, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.UOMName, '')}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(item.Quantity, 2, ",")}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(item.QuantityReceived, 2, ",")}</td>
                            <td className='colnowrap text-right w-36 min-w-36 bg2Light2 font-bold'>{AccessData.FormatCurrency(rq, 2, ",")}</td>
                          </tr>
                        );
                      }
                    })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="footerModal">
            <div className="flex flex-row items-center justify-center w-full">
              <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-2 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button" onClick={debounce(() => { 
                  handleSubmit(); 
                }, 500)}>
                Tạo phiếu nhập
              </button>
            </div>
          </div>
        </div>
      );
    }
  }


  const ListDocumentType = strTypePOI;
  const OpenForm = async () => {
    await ResetColumnValue();
    OpenModal(1, `Tạo phiếu nhập kho đơn hàng`, "", "", null);
  }
  const OpenReceipt = (fd,td,lc) => {
    localStorage.setItem("params_tb", JSON.stringify(location.state.params)); // hoặc sessionStorage
    //docno = docno.replace(/\\/g, "_0_").replace(/\//g, "_0_");
    fd = fd.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    td = td.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    // sc = sc.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    // rp = rp.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    lc = lc.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    let ss1 = fd+"&"+td+"&"+lc;
    window.open("/Frames/WHReceiptmentHeader/"+ss1+"/0/0/0", "_blank");
  }

  const handleSubmit = async () => {
    setLoading(true); 
    let code = "";
    let ms = "";
    let h = await AccessData.APICopyPurchaseOrder2ItemJournal(idsql, pwsql,param.FDocumentNo,param.FCrossReferenceNo,userID);
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }
    if (code === 100 || code === 200) {
      // setNotic({
      //   result: "success",
      //   message: `Bạn đã tạo phiếu nhập kho ${itemSelect.No} thành công`,
      // });
      OpenReceipt(itemSelect.RequestedReceiptDate,itemSelect.RequestedReceiptDate,itemSelect.LocationCode);
      await ReloadDataSelected(itemSelect.No);
      await GetListParent(PageP);
      await ResetColumnValue();
      CloseModal();
      setLoading(false);
      return { status: "success" };
    } else {
      if(parseInt(code) === 5012){        
        setNotic({
          result: "warning",
          message: ms,
        });
        setLoading(false);
        OpenReceipt(moment(new Date()).format("yyyy-01-01"), moment(new Date()).format("yyyy-MM-DD"), itemSelect.LocationCode);
      } else {
        setNotic({
          result: "error",
          message: "Lỗi không thể yêu cầu nhập kho.\r\n" + ms,
        });
        setLoading(false);
      }      
    }
    setLoading(false); 
  };

  const [listDef, setListDef] = useState([]);



  useEffect(() => {
    (async () => {
      await ResetColumnValue();
    })();
  }, [itemSelect]);

  return (
    <>
      <div className="divbutonH bg-green-600 hover:bg-green-700" title="Tạo phiếu nhập kho" onClick={() => {OpenForm();}} >
        <IoPaperPlaneOutline size={20} color='#fff' />
      </div>

      {pModal.showModal === true ? (
        <>
          <div className="modal py-2" id="md1">
            <div className="modaldiv2">
              {ReturnModal()}
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : (null)}
    </>
  );
}
export default CopyPO2IJ;
