import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
//import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";


function DeleteRow({ itemSelect, GetListDef, ResetValueColumn, PageF,setTabview }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,userID:userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let dno = AccessData.IsDBNULL(itemSelect.No, "");
    let yr = AccessData.IsDBNULL(itemSelect.YourReference, "");
    let strSql = `INSERT INTO [Transfer Delete Header]([No_],[From Location Code],[To location Code],[Document Date],[Posting Date],[Shipment Date],[Receipt Date],[In Transit Location Code],[Shipment No_],[Receipt No_],[External Document No_],[Shipping Agent Code],[Shipping Agent Service Code],[Description],[Transaction Type],[Transport Method],[Source Code],[Area],[Transaction Specification],[Currency Code],[Currency Factor],[Status],[Login ID],[Mandator],[Document Type],[Reason Code],[Order Status],[Responsibility Center],[MCP],[Transport ID],[Project Code],[Job Code],[Originally Ordered No_],[Driver Name],[From Source Code],[To Source Code],[From Responsibility Center],[To Responsibility Center],[Task Code],[Step Code],[Ship],[Receive],[Request Shipment Date],[Contract No_],[Your Reference],[TotalAmount],[Printed],[Time])
        SELECT [No_],[From Location Code],[To location Code],[Document Date],[Posting Date],[Shipment Date],[Receipt Date],[In Transit Location Code],[Shipment No_],[Receipt No_],[External Document No_],[Shipping Agent Code],[Shipping Agent Service Code],[Description],[Transaction Type],[Transport Method],[Source Code],[Area],[Transaction Specification],[Currency Code],[Currency Factor],[Status],N'${userID}' [Login ID],[Mandator],[Document Type],[Reason Code],[Order Status],[Responsibility Center],[MCP],[Transport ID],[Project Code],[Job Code],[Originally Ordered No_],[Driver Name],[From Source Code],[To Source Code],[From Responsibility Center],[To Responsibility Center],[Task Code],[Step Code],[Ship],[Receive],[Request Shipment Date],[Contract No_],[Your Reference],[TotalAmount],[Printed],GETDATE() [Time]
        FROM [Transfer Order Header] WHERE [No_]=N'${dno}';
        INSERT INTO [Transfer Delete Line]([Document No_],[Line No_],[Item No_],[Description],[Quantity],[Qty_ to Ship],[Qty_ to Receive],[Quantity Shipped],[Quantity Received],[Unit of Measure Code],[Qty_ per Unit of Measure],[Outstanding Quantity],[Gross Weight],[Net Weight],[Unit Volume],[Units per Parcel],[Shipment Date],[Receipt Date],[Status],[Unit Cost],[Unit Cost (LCY)],[Amount],[Amount (LCY)],[Variant Code],[Lot No_],[Applies-to Entry],[Unit Price],[Unit Price (LCY)],[Reason Code],[Project Code],[Job Code],[From Bin Code],[To Bin Code],[VAT Base Amount],[VAT Amount],[From Location Code],[To Location Code],[QAQC No_],[Expiration Date],[VAT %],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Experiment No_],[In Transit Location Code],[Item Name],[Roll Length],[Document Type],[Service Order No_])
        SELECT [Document No_],[Line No_],[Item No_],[Description],[Quantity],[Qty_ to Ship],[Qty_ to Receive],[Quantity Shipped],[Quantity Received],[Unit of Measure Code],[Qty_ per Unit of Measure],[Outstanding Quantity],[Gross Weight],[Net Weight],[Unit Volume],[Units per Parcel],[Shipment Date],[Receipt Date],[Status],[Unit Cost],[Unit Cost (LCY)],[Amount],[Amount (LCY)],[Variant Code],[Lot No_],[Applies-to Entry],[Unit Price],[Unit Price (LCY)],[Reason Code],[Project Code],[Job Code],[From Bin Code],[To Bin Code],[VAT Base Amount],[VAT Amount],[From Location Code],[To Location Code],[QAQC No_],[Expiration Date],[VAT %],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Experiment No_],[In Transit Location Code],[Item Name],[Roll Length],[Document Type],[Service Order No_]
        FROM [Transfer Order Line] WHERE [Document No_]=N'${dno}';
        UPDATE l set l.[Status]=2,l.[Qty_ to Ship]=(l.[Qty_ to Ship]+(a.[Quantity]/l.[Qty_ per Unit of Measure])),l.[Qty_ to Receive]=0
        ,l.[Quantity Shipped]=(l.[Quantity Shipped]-(a.[Quantity]/l.[Qty_ per Unit of Measure])),l.[Quantity Received]=(l.[Quantity Received]-(a.[Quantity]/l.[Qty_ per Unit of Measure]))
        ,l.[Applies-to Entry]=CASE WHEN (l.[Quantity Shipped]-(a.[Quantity]/l.[Qty_ per Unit of Measure]))<=0 THEN '' ELSE l.[Applies-to Entry] END
        FROM [Transfer Planning Line] l JOIN (
            SELECT a.[Line No_],a.[Item No_],SUM(a.[Quantity]*a.[Qty_ per Unit of Measure]) [Quantity],b.[Your Reference] 
            FROM [Transfer Order Line] a JOIN [Transfer Order Header] b ON a.[Document No_]=b.[No_]
            WHERE a.[Document No_]=N'${dno}' AND b.[Your Reference]=N'${yr}'
            GROUP BY a.[Line No_],a.[Item No_],b.[Your Reference]
        ) a ON l.[Line No_]=a.[Line No_] AND l.[Item No_]=a.[Item No_] AND l.[Document No_]=a.[Your Reference]
        WHERE l.[Document No_]=N'${yr}';
        UPDATE a set a.[Status]=CASE WHEN b.[COUNTTO] > 0 THEN a.[Status] ELSE 2 END
        FROM [Transfer Planning Header] a LEFT JOIN (
            SELECT b.[Your Reference], COUNT(*) [COUNTTO]
            FROM [Transfer Order Header] b WHERE b.[No_]!=N'${dno}' AND b.[Your Reference]=N'${yr}' GROUP BY b.[Your Reference]
        ) b ON a.[No_] = b.[Your Reference]
        WHERE a.[No_]=N'${yr}';
        DELETE FROM [Transfer Order Header] WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID, 0)} AND [No_]=N'${dno}';
        DELETE FROM [Transfer Order Line] WHERE [Document No_]=N'${dno}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      await ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa đơn dự trù hàng ${itemSelect.No} thành công`,
      });
      setLoading(false);
      setTabview("g");
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-report"
        />
        <Modal.Body
          name="delete-report"
          title="Xóa đơn dự trù hàng"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default DeleteRow;
