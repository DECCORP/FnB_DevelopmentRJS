import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
// import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";


function DeleteRow({ itemSelect, GetListDef, ResetValueColumn, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);

    //kiem tra co lien ket khong, truoc khi xoa du lieu
    // const result = await isValueExistsInTables({ id: idsql, pw: pwsql, tables: ['Sales Order Line'], column: 'Document No_', value: itemSelect.No })
    // if (result === 'FALSE') {

      let strSql = `INSERT INTO [Sales Delete Header]([Document Type],[No_],[Sell-to Customer No_],[Bill-to Customer No_],[Bill-to Name],[Bill-to Name 2],[Bill-to Address],[Bill-to Address 2],[Bill-to City],[Bill-to Contact],[Your Reference],[Ship-to Code],[Ship-to Name],[Ship-to Name 2],[Ship-to Address]
                ,[Ship-to Address 2],[Ship-to City],[Ship-to Contact],[Order Date],[Posting Date],[Shipment Date],[Posting Description],[Payment Terms Code],[Due Date],[Payment Discount %],[Pmt_ Discount Date],[Shipment Method Code],[Location Code],
                [Customer Posting Group],[Currency Code],[Currency Factor],[Customer Price Group],[Prices Including VAT],[Invoice Customer Code],[Customer Disc_ Group],[Language Code],[Salesperson Code],[Order Class],[No_ Printed],[On Hold],[Applies-to Doc_ Type]
                ,[Applies-to Doc_ No_],[Bal_ Account No_],[Job No_],[Ship],[Invoice],[Shipping No_],[Posting No_],[Last Shipping No_],[Last Posting No_],[VAT Registration No_],[Combine Shipments],[Reason Code],[EU 3-Party Trade],[Transaction Type]
                ,[Transport Method],[VAT Country Code],[Sell-to Customer Name],[Sell-to Customer Name 2],[Sell-to Address],[Sell-to Address 2],[Sell-to City],[Sell-to Contact],[Bill-to Post Code],[Bill-to County],[Bill-to Country Code],[Sell-to Post Code]
                ,[Sell-to County],[Sell-to Country Code],[Ship-to Post Code],[Ship-to County],[Ship-to Country Code],[Bal_ Account Type],[Exit Point],[Correction],[Document Date],[External Document No_],[Area],[Transaction Specification],[Payment Method Code]
                ,[Shipping Agent Code],[Package Tracking No_],[Source Code],[Posting No_ Series],[Shipping No_ Series],[Tax Area Code],[Tax Liable],[VAT Bus_ Posting Group],[Reserve],[Applies-to ID],[VAT Base Discount %],[Status],
                [Invoice Discount Calculation],[Invoice Discount Value],[Send IC Document],[IC Status],[Sell-to IC Partner Code],[Bill-to IC Partner Code],[IC Direction],[Doc_ No_ Occurrence],[Campaign No_],[Sell-to Customer Template Code],[Sell-to Contact No_],
                [Bill-to Contact No_],[Bill-to Customer Template Code],[Opportunity No_],[Responsibility Center],[Shipping Advice],[Posting from Whse_ Ref_],[Requested Delivery Date],[Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],
                [Shipping Agent Service Code],[Receive],[Return Receipt No_],[Return Receipt No_ Series],[Last Return Receipt No_],[Service Mgt_ Document],[Expiration Date],[CP Status],[Auto Created],[Login ID],[Web Site Code],[Allow Line Disc_],[Get Shipment Used],
                [VAT Description],[Date Received],[Time Received],[Date Sent],[Time Sent],[Customer Quote No_],[Customer Order No_],[MCP],[Driver Name],[Transport ID],[Ordering User],[Delivery User],[Invoicing User],[Warehouse User],[Picking User],
                [Packing User],[Recipient No_],[Line Discount %],[Line Discount Amount],[Invoice Type],[DDLM],[TPLM],[Percent Discount],[Percent Discount 2],[Amount Campaign])
                SELECT [Document Type],[No_],[Sell-to Customer No_],[Bill-to Customer No_],[Bill-to Name],[Bill-to Name 2],[Bill-to Address],[Bill-to Address 2],[Bill-to City],[Bill-to Contact],[Your Reference],[Ship-to Code],[Ship-to Name],[Ship-to Name 2],[Ship-to Address]
                ,[Ship-to Address 2],[Ship-to City],[Ship-to Contact],[Order Date],[Posting Date],[Shipment Date],[Posting Description],[Payment Terms Code],[Due Date],[Payment Discount %],[Pmt_ Discount Date],[Shipment Method Code],[Location Code],
                [Customer Posting Group],[Currency Code],[Currency Factor],[Customer Price Group],[Prices Including VAT],[Invoice Customer Code],[Customer Disc_ Group],[Language Code],[Salesperson Code],[Order Class],[No_ Printed],[On Hold],[Applies-to Doc_ Type]
                ,[Applies-to Doc_ No_],[Bal_ Account No_],[Job No_],[Ship],[Invoice],[Shipping No_],[Posting No_],[Last Shipping No_],[Last Posting No_],[VAT Registration No_],[Combine Shipments],[Reason Code],[EU 3-Party Trade],[Transaction Type]
                ,[Transport Method],[VAT Country Code],[Sell-to Customer Name],[Sell-to Customer Name 2],[Sell-to Address],[Sell-to Address 2],[Sell-to City],[Sell-to Contact],[Bill-to Post Code],[Bill-to County],[Bill-to Country Code],[Sell-to Post Code]
                ,[Sell-to County],[Sell-to Country Code],[Ship-to Post Code],[Ship-to County],[Ship-to Country Code],[Bal_ Account Type],[Exit Point],[Correction],[Document Date],[External Document No_],[Area],[Transaction Specification],[Payment Method Code]
                ,[Shipping Agent Code],[Package Tracking No_],[Source Code],[Posting No_ Series],[Shipping No_ Series],[Tax Area Code],[Tax Liable],[VAT Bus_ Posting Group],[Reserve],[Applies-to ID],[VAT Base Discount %],[Status],
                [Invoice Discount Calculation],[Invoice Discount Value],[Send IC Document],[IC Status],[Sell-to IC Partner Code],[Bill-to IC Partner Code],[IC Direction],[Doc_ No_ Occurrence],[Campaign No_],[Sell-to Customer Template Code],[Sell-to Contact No_],
                [Bill-to Contact No_],[Bill-to Customer Template Code],[Opportunity No_],[Responsibility Center],[Shipping Advice],[Posting from Whse_ Ref_],[Requested Delivery Date],[Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],
                [Shipping Agent Service Code],[Receive],[Return Receipt No_],[Return Receipt No_ Series],[Last Return Receipt No_],[Service Mgt_ Document],[Expiration Date],[CP Status],[Auto Created],[Login ID],[Web Site Code],[Allow Line Disc_],[Get Shipment Used],
                [VAT Description],[Date Received],[Time Received],[Date Sent],[Time Sent],[Customer Quote No_],[Customer Order No_],[MCP],[Driver Name],[Transport ID],[Ordering User],[Delivery User],[Invoicing User],[Warehouse User],[Picking User],
                [Packing User],[Recipient No_],[Line Discount %],[Line Discount Amount],[Invoice Type],[DDLM],[TPLM],[Percent Discount],[Percent Discount 2],[Amount Campaign]
                FROM [Sales Order Header] WHERE [No_]=N'${AccessData.IsDBNULL(itemSelect.No, "")}';
                INSERT INTO [Sales Delete Line]([Document Type],[Document No_],[Line No_],[Sell-to Customer No_],[Type],[No_],[Location Code],[Posting Group],[Shipment Date],[Description],[Description 2],[Unit of Measure],[Quantity],[Outstanding Quantity],[Qty_ to Invoice],[Qty_ to Ship]
                ,[Unit Price],[Unit Cost (LCY)],[VAT %],[Line Discount %],[Line Discount Amount],[Amount],[Amount Including VAT],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],[Appl_-to Item Entry],[Customer Price Group]
                ,[Job No_],[Appl_-to Job Entry],[Phase Code],[Task Code],[Step Code],[Job Applies-to ID],[Apply and Close (Job)],[Work Type Code],[Outstanding Amount],[Qty_ Shipped Not Invoiced],[Shipped Not Invoiced],[Quantity Shipped],[Quantity Invoiced]
                ,[Shipment No_],[Shipment Line No_],[Profit %],[Bill-to Customer No_],[Inv_ Discount Amount],[Purchase Order No_],[Purch_ Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],
                [Transaction Type],[Transport Method],[Attached to Line No_],[Exit Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)]
                ,[Shipped Not Invoiced (LCY)],[Reserve],[Blanket Order No_],[Blanket Order Line No_],[VAT Amount],[Unit Cost],[Status],[Line Amount],[VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],
                [IC Partner Reference],[Variant Code],[Lot No_],[Qty_ per Unit of Measure],[Planned],[Unit of Measure Code],[Quantity (Base)],[Outstanding Qty_ (Base)],[Qty_ to Invoice (Base)],[Qty_ to Ship (Base)],[Qty_ Shipped Not Invd_ (Base)],[Qty_ Shipped (Base)]
                ,[Qty_ Invoiced (Base)],[FA Posting Date],[Depreciation Book Code],[Depr_ until FA Posting Date],[Duplicate in Depreciation Book],[Use Duplication List],[Responsibility Center],[Out-of-Stock Substitution],[Originally Ordered No_],
                [Originally Ordered Var_ Code],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Purchase No_]
                ,[Special Order Purch_ Line No_],[Completely Shipped],[Requested Delivery Date],[Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],[Planned Delivery Date],[Planned Shipment Date],[Shipping Agent Code],
                [Shipping Agent Service Code],[Allow Item Charge Assignment],[Return Qty_ to Receive],[Return Qty_ to Receive (Base)],[Return Qty_ Rcd_ Not Invd_],[Ret_ Qty_ Rcd_ Not Invd_(Base)],[Return Rcd_ Not Invd_],[Return Rcd_ Not Invd_ (LCY)],[Return Qty_ Received],
                [Return Qty_ Received (Base)],[Appl_-from Item Entry],[Service Contract No_],[Service Order No_],[Service Item No_],[Appl_-to Service Entry],[Service Item Line No_],[Serv_ Price Adjmt_ Gr_ Code],[BOM Item No_],[Return Receipt No_],[Return Receipt Line No_]
                ,[Return Reason Code],[Allow Line Disc_],[Customer Disc_ Group],[SalesPerson Code],[Bin Code],[Expiration Date],[Experiment No_],[Usage %],[Campaign No_],[Customer Quote No_],[Sale off hold],[Sale off percent],[Unit Price (Base)],[No_ 2]
                ,[ABC],[Commission %],[Payment No_],[Duration],[Attachment No_],[Difficulty Level],[Score],[Reason Code],[Custom No_],[Custom Date],[Free of Purchase Account],[No_ 3],[Recipient No_],[Scrap Percent],[Stock Calculation Type],[Tolerance %]
                ,[Description 3],[Customer Destination],[Date of Manuf_ Finish],[Item Specification],[Item Type],[Design No_],[Indirect Cost %],[Batch No_],[Roll Length],[Item Name],[Order Line No_],[Date of Manufacture],[Unit Price (LCY)],[Amount (LCY)]
                ,[Quantity 1],[Quantity 2],[Quantity 3])
                SELECT [Document Type],[Document No_],[Line No_],[Sell-to Customer No_],[Type],[No_],[Location Code],[Posting Group],[Shipment Date],[Description],[Description 2],[Unit of Measure],[Quantity],[Outstanding Quantity],[Qty_ to Invoice],[Qty_ to Ship]
                ,[Unit Price],[Unit Cost (LCY)],[VAT %],[Line Discount %],[Line Discount Amount],[Amount],[Amount Including VAT],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],[Appl_-to Item Entry],[Customer Price Group]
                ,[Job No_],[Appl_-to Job Entry],[Phase Code],[Task Code],[Step Code],[Job Applies-to ID],[Apply and Close (Job)],[Work Type Code],[Outstanding Amount],[Qty_ Shipped Not Invoiced],[Shipped Not Invoiced],[Quantity Shipped],[Quantity Invoiced]
                ,[Shipment No_],[Shipment Line No_],[Profit %],[Bill-to Customer No_],[Inv_ Discount Amount],[Purchase Order No_],[Purch_ Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],
                [Transaction Type],[Transport Method],[Attached to Line No_],[Exit Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)]
                ,[Shipped Not Invoiced (LCY)],[Reserve],[Blanket Order No_],[Blanket Order Line No_],[VAT Amount],[Unit Cost],[Status],[Line Amount],[VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],
                [IC Partner Reference],[Variant Code],[Lot No_],[Qty_ per Unit of Measure],[Planned],[Unit of Measure Code],[Quantity (Base)],[Outstanding Qty_ (Base)],[Qty_ to Invoice (Base)],[Qty_ to Ship (Base)],[Qty_ Shipped Not Invd_ (Base)],[Qty_ Shipped (Base)]
                ,[Qty_ Invoiced (Base)],[FA Posting Date],[Depreciation Book Code],[Depr_ until FA Posting Date],[Duplicate in Depreciation Book],[Use Duplication List],[Responsibility Center],[Out-of-Stock Substitution],[Originally Ordered No_],
                [Originally Ordered Var_ Code],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Purchase No_]
                ,[Special Order Purch_ Line No_],[Completely Shipped],[Requested Delivery Date],[Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],[Planned Delivery Date],[Planned Shipment Date],[Shipping Agent Code],
                [Shipping Agent Service Code],[Allow Item Charge Assignment],[Return Qty_ to Receive],[Return Qty_ to Receive (Base)],[Return Qty_ Rcd_ Not Invd_],[Ret_ Qty_ Rcd_ Not Invd_(Base)],[Return Rcd_ Not Invd_],[Return Rcd_ Not Invd_ (LCY)],[Return Qty_ Received],
                [Return Qty_ Received (Base)],[Appl_-from Item Entry],[Service Contract No_],[Service Order No_],[Service Item No_],[Appl_-to Service Entry],[Service Item Line No_],[Serv_ Price Adjmt_ Gr_ Code],[BOM Item No_],[Return Receipt No_],[Return Receipt Line No_]
                ,[Return Reason Code],[Allow Line Disc_],[Customer Disc_ Group],[SalesPerson Code],[Bin Code],[Expiration Date],[Experiment No_],[Usage %],[Campaign No_],[Customer Quote No_],[Sale off hold],[Sale off percent],[Unit Price (Base)],[No_ 2]
                ,[ABC],[Commission %],[Payment No_],[Duration],[Attachment No_],[Difficulty Level],[Score],[Reason Code],[Custom No_],[Custom Date],[Free of Purchase Account],[No_ 3],[Recipient No_],[Scrap Percent],[Stock Calculation Type],[Tolerance %]
                ,[Description 3],[Customer Destination],[Date of Manuf_ Finish],[Item Specification],[Item Type],[Design No_],[Indirect Cost %],[Batch No_],[Roll Length],[Item Name],[Order Line No_],[Date of Manufacture],[Unit Price (LCY)],[Amount (LCY)]
                ,[Quantity 1],[Quantity 2],[Quantity 3] FROM [Sales Order Line] WHERE [Document No_]=N'${AccessData.IsDBNULL(itemSelect.No, "")}';      
                DELETE FROM [Sales Order Header] WHERE [No_]=N'${AccessData.IsDBNULL(itemSelect.No, "")}';
                DELETE FROM [Sales Order Line] WHERE [Document No_]=N'${AccessData.IsDBNULL(itemSelect.No, "")}';`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã xóa thông tin  ${itemSelect.No} thành công`,
        });
        setLoading(false);
        ResetValueColumn("g");
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xóa ${pC.value[0]}`,
        });
        setLoading(false);
      }

    // }
    // else {
    //   setNotic({
    //     result: "error",
    //     message: `Phiếu ${itemSelect.No} đang có dữ liệu liên quan, vui lòng xóa dữ liệu liên quan trước khi xóa dữ liệu này!!!`,
    //   });
    //   setLoading(false);
    //   return { status: "success" };
    // }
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
          title="Xóa thông tin đơn bán buôn (HO)"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default DeleteRow;
