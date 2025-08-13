import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import moment from "moment";
// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

function PurchaseReturnDeleteRow({
    itemSelect,
    idsql,
    pwsql,
    GetListDef,
    RollBackMainPage,
    PageF
}) {

    const { setLoading, setNotic } = useAppContext();

    const handleSubmit = async () => {
        setLoading(true);
        let n = moment(new Date).format("yyyy-MM-DD");
        let strSql = `
                INSERT INTO [Purchase Delete Header]([Document Type],[No_],[Buy-from Vendor No_],[Pay-to Vendor No_],[Pay-to Name],[Pay-to Name 2],[Pay-to Address],[Pay-to Address 2],[Pay-to City],[Pay-to Contact],[Your Reference],[Ship-to Code],[Ship-to Name],[Ship-to Name 2],
                [Ship-to Address],[Ship-to Address 2],[Ship-to City],[Ship-to Contact],[Order Date],[Posting Date],[Expected Receipt Date],[Posting Description],[Payment Terms Code],[Due Date],[Payment Discount %],[Pmt_ Discount Date],[Shipment Method Code],
                [Location Code],[Vendor Posting Group],[Currency Code],[Currency Factor],[Prices Including VAT],[Invoice Disc_ Code],[Language Code],[Purchaser Code],[Order Class],[No_ Printed],[On Hold],[Applies-to Doc_ Type],[Applies-to Doc_ No_],[Bal_ Account No_]
                ,[Job No_],[Receive],[Invoice],[Receiving No_],[Posting No_],[Last Receiving No_],[Last Posting No_],[Vendor Order No_],[Vendor Shipment No_],[External Document No_],[Vendor Cr_ Memo No_],[VAT Registration No_],[Sell-to Customer No_],
                [Reason Code],[Transaction Type],[Transport Method],[VAT Country Code],[Buy-from Vendor Name],[Buy-from Vendor Name 2],[Buy-from Address],[Buy-from Address 2],[Buy-from City],[Buy-from Contact],[Pay-to Post Code],[Pay-to County],[Pay-to Country Code]
                ,[Buy-from Post Code],[Buy-from County],[Buy-from Country Code],[Ship-to Post Code],[Ship-to County],[Ship-to Country Code],[Bal_ Account Type],[Order Address Code],[Entry Point],[Correction],[Document Date],[Area],[Transaction Specification]
                ,[Payment Method Code],[Source Code],[Posting No_ Series],[Receiving No_ Series],[Tax Area Code],[Tax Liable],[VAT Bus_ Posting Group],[Applies-to ID],[VAT Base Discount %],[Status],[Invoice Discount Calculation],[Invoice Discount Value],
                [Send IC Document],[IC Status],[Buy-from IC Partner Code],[Pay-to IC Partner Code],[IC Direction],[Doc_ No_ Occurrence],[Campaign No_],[Buy-from Contact No_],[Pay-to Contact No_],[Responsibility Center],[Posting from Whse_ Ref_],
                [Requested Receipt Date],[Promised Receipt Date],[Lead Time Calculation],[Inbound Whse_ Handling Time],[Vendor Authorization No_],[Return Shipment No_],[Return Shipment No_ Series],[Ship],[Last Return Shipment No_],[VAT Description],[Date Received],
                [Time Received],[Date Sent],[Time Sent],[Vendor Quote No_],[Original Country],[Login ID],[MCP],[Transport ID],[Driver Name],[Ordering User],[Delivery User],[Invoicing User],[Warehouse User],[Picking User],[Packing User],[Overhead Rate],
                [Tax Vendor No_],[Tax Due Date],[Customs Department],[Free of Purchase Account],[Checked],[Container],[No_ 2],[Transfer],[THC],[System Date],[Expected Receipt To Date],[Pricing Conditions],[Other Terms],[Require Adjustment],[Received Days]
                ,[External Document Days],[Description],[Received No_],[Days of Debt],[FFReceivedNo],[FFReceivedDate],[Order Type],[Departments],[TotalAmount],[Delete Date])
                SELECT [Document Type],[No_],[Buy-from Vendor No_],[Pay-to Vendor No_],[Pay-to Name],[Pay-to Name 2],[Pay-to Address],[Pay-to Address 2],[Pay-to City],[Pay-to Contact],[Your Reference],[Ship-to Code],[Ship-to Name],[Ship-to Name 2],
                [Ship-to Address],[Ship-to Address 2],[Ship-to City],[Ship-to Contact],[Order Date],[Posting Date],[Expected Receipt Date],[Posting Description],[Payment Terms Code],[Due Date],[Payment Discount %],[Pmt_ Discount Date],[Shipment Method Code],
                [Location Code],[Vendor Posting Group],[Currency Code],[Currency Factor],[Prices Including VAT],[Invoice Disc_ Code],[Language Code],[Purchaser Code],[Order Class],[No_ Printed],[On Hold],[Applies-to Doc_ Type],[Applies-to Doc_ No_],[Bal_ Account No_]
                ,[Job No_],[Receive],[Invoice],[Receiving No_],[Posting No_],[Last Receiving No_],[Last Posting No_],[Vendor Order No_],[Vendor Shipment No_],[External Document No_],[Vendor Cr_ Memo No_],[VAT Registration No_],[Sell-to Customer No_],
                [Reason Code],[Transaction Type],[Transport Method],[VAT Country Code],[Buy-from Vendor Name],[Buy-from Vendor Name 2],[Buy-from Address],[Buy-from Address 2],[Buy-from City],[Buy-from Contact],[Pay-to Post Code],[Pay-to County],[Pay-to Country Code]
                ,[Buy-from Post Code],[Buy-from County],[Buy-from Country Code],[Ship-to Post Code],[Ship-to County],[Ship-to Country Code],[Bal_ Account Type],[Order Address Code],[Entry Point],[Correction],[Document Date],[Area],[Transaction Specification]
                ,[Payment Method Code],[Source Code],[Posting No_ Series],[Receiving No_ Series],[Tax Area Code],[Tax Liable],[VAT Bus_ Posting Group],[Applies-to ID],[VAT Base Discount %],[Status],[Invoice Discount Calculation],[Invoice Discount Value],
                [Send IC Document],[IC Status],[Buy-from IC Partner Code],[Pay-to IC Partner Code],[IC Direction],[Doc_ No_ Occurrence],[Campaign No_],[Buy-from Contact No_],[Pay-to Contact No_],[Responsibility Center],[Posting from Whse_ Ref_],
                [Requested Receipt Date],[Promised Receipt Date],[Lead Time Calculation],[Inbound Whse_ Handling Time],[Vendor Authorization No_],[Return Shipment No_],[Return Shipment No_ Series],[Ship],[Last Return Shipment No_],[VAT Description],[Date Received],
                [Time Received],[Date Sent],[Time Sent],[Vendor Quote No_],[Original Country],[Login ID],[MCP],[Transport ID],[Driver Name],[Ordering User],[Delivery User],[Invoicing User],[Warehouse User],[Picking User],[Packing User],[Overhead Rate],
                [Tax Vendor No_],[Tax Due Date],'' [Customs Department],[Free of Purchase Account],[Checked],0 [Container],'' [No_ 2],0 [Transfer],[THC],[System Date],'${n}'[Expected Receipt To Date],0 [Pricing Conditions],'' [Other Terms],[Require Adjustment],[Received Days]
                ,[External Document Days],[Description],[Received No_],[Days of Debt],[FFReceivedNo],[FFReceivedDate],0 [Order Type],'' [Departments],0 [TotalAmount],'${n}' [Delete Date]
                FROM [Purchase Return Order Header] WHERE [No_]=N'${AccessData.IsDBNULL(itemSelect.No_, '')}';
                INSERT INTO [Purchase Delete Line]([Document Type],[Document No_],[Line No_],[Buy-from Vendor No_],[Type],[No_],[Location Code],[Posting Group],[Expected Receipt Date],[Description],[Description 2],[Unit of Measure],[Quantity],[Outstanding Quantity],[Qty_ to Invoice],
                [Qty_ to Receive],[Direct Unit Cost],[Unit Cost (LCY)],[VAT %],[Line Discount %],[Line Discount Amount],[Amount],[Amount Including VAT],[Unit Price (LCY)],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],
                [Appl_-to Item Entry],[Job No_],[Phase Code],[Task Code],[Step Code],[Indirect Cost %],[Outstanding Amount],[Qty_ Rcd_ Not Invoiced],[Amt_ Rcd_ Not Invoiced],[Quantity Received],[Quantity Invoiced],[Receipt No_],[Receipt Line No_],[Profit %],
                [Pay-to Vendor No_],[Inv_ Discount Amount],[Vendor Item No_],[Sales Order No_],[Sales Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],[Transaction Type],[Transport Method],
                [Attached to Line No_],[Entry Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[Use Tax],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)],[Amt_ Rcd_ Not Invoiced (LCY)]
                ,[Blanket Order No_],[Blanket Order Line No_],[VAT Amount],[Unit Cost],[Status],[Line Amount],[VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],[IC Partner Reference],[Prod_ Order No_],[Variant Code]
                ,[Bin Code],[Qty_ per Unit of Measure],[Unit of Measure Code],[Quantity (Base)],[Outstanding Qty_ (Base)],[Qty_ to Invoice (Base)],[Qty_ to Receive (Base)],[Qty_ Rcd_ Not Invoiced (Base)],[Qty_ Received (Base)],[Qty_ Invoiced (Base)],
                [FA Posting Date],[FA Posting Type],[Depreciation Book Code],[Salvage Value],[Depr_ until FA Posting Date],[Depr_ Acquisition Cost],[Maintenance Code],[Insurance No_],[Budgeted FA No_],[Duplicate in Depreciation Book],[Use Duplication List],
                [Responsibility Center],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Sales No_],
                [Special Order Sales Line No_],[Completely Received],[Requested Receipt Date],[Promised Receipt Date],[Lead Time Calculation],[Inbound Whse_ Handling Time],[Planned Receipt Date],[Order Date],[Allow Item Charge Assignment],[Return Qty_ to Ship],
                [Return Qty_ to Ship (Base)],[Return Qty_ Shipped Not Invd_],[Ret_ Qty_ Shpd Not Invd_(Base)],[Return Shpd_ Not Invd_],[Return Shpd_ Not Invd_ (LCY)],[Return Qty_ Shipped],[Return Qty_ Shipped (Base)],[Return Shipment No_],[Return Shipment Line No_],
                [Return Reason Code],[Routing No_],[Operation No_],[Work Center No_],[Finished],[Prod_ Order Line No_],[Overhead Rate],[MPS Order],[Planning Flexibility],[Safety Lead Time],[Routing Reference No_],[Original Country],[Lot No_],[Expiration Date],
                [Experiment No_],[Usage %],[Checked],[Error],[Sold],[Temped],[Priority],[No_ 2],[Payment No_],[IF Amount],[Free of Purchase Account],[Print],[Description 1],[Category Code],[Diameter],[Height],[Sub Group Code],[Surface],[Amount 2],[Width],[Length]
                ,[Quantity Received (Base)],[Item Specification],[Origin of Material],[Item Name],[Order Line No_],[Date of Manufacture],[Test Result],[QA Comments],[Service Order No_],[Unit Price],[Unit Average],[Source Code])
                SELECT [Document Type],[Document No_],[Line No_],[Buy-from Vendor No_],[Type],[No_],[Location Code],[Posting Group],[Expected Receipt Date],[Description],[Description 2],[Unit of Measure],[Quantity],[Outstanding Quantity],[Qty_ to Invoice],
                [Qty_ to Receive],[Direct Unit Cost],[Unit Cost (LCY)],[VAT %],[Line Discount %],[Line Discount Amount],[Amount],[Amount Including VAT],[Unit Price (LCY)],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],
                [Appl_-to Item Entry],[Job No_],[Phase Code],[Task Code],[Step Code],[Indirect Cost %],[Outstanding Amount],[Qty_ Rcd_ Not Invoiced],[Amt_ Rcd_ Not Invoiced],[Quantity Received],[Quantity Invoiced],[Receipt No_],[Receipt Line No_],[Profit %],
                [Pay-to Vendor No_],[Inv_ Discount Amount],[Vendor Item No_],[Sales Order No_],[Sales Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],[Transaction Type],[Transport Method],
                [Attached to Line No_],[Entry Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[Use Tax],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)],[Amt_ Rcd_ Not Invoiced (LCY)]
                ,[Blanket Order No_],[Blanket Order Line No_],[VAT Amount],[Unit Cost],[Status],[Line Amount],[VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],[IC Partner Reference],[Prod_ Order No_],[Variant Code]
                ,[Bin Code],[Qty_ per Unit of Measure],[Unit of Measure Code],[Quantity (Base)],[Outstanding Qty_ (Base)],[Qty_ to Invoice (Base)],[Qty_ to Receive (Base)],[Qty_ Rcd_ Not Invoiced (Base)],[Qty_ Received (Base)],[Qty_ Invoiced (Base)],
                [FA Posting Date],[FA Posting Type],[Depreciation Book Code],[Salvage Value],[Depr_ until FA Posting Date],[Depr_ Acquisition Cost],[Maintenance Code],[Insurance No_],[Budgeted FA No_],[Duplicate in Depreciation Book],[Use Duplication List],
                [Responsibility Center],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Sales No_],
                [Special Order Sales Line No_],[Completely Received],[Requested Receipt Date],[Promised Receipt Date],[Lead Time Calculation],[Inbound Whse_ Handling Time],[Planned Receipt Date],[Order Date],[Allow Item Charge Assignment],[Return Qty_ to Ship],
                [Return Qty_ to Ship (Base)],[Return Qty_ Shipped Not Invd_],[Ret_ Qty_ Shpd Not Invd_(Base)],[Return Shpd_ Not Invd_],[Return Shpd_ Not Invd_ (LCY)],[Return Qty_ Shipped],[Return Qty_ Shipped (Base)],[Return Shipment No_],[Return Shipment Line No_],
                [Return Reason Code],[Routing No_],[Operation No_],[Work Center No_],[Finished],[Prod_ Order Line No_],[Overhead Rate],[MPS Order],[Planning Flexibility],[Safety Lead Time],[Routing Reference No_],[Original Country],[Lot No_],[Expiration Date],
                [Experiment No_],[Usage %],[Checked],[Error],[Sold],[Temped],[Priority],[No_ 2],[Payment No_],[IF Amount],[Free of Purchase Account],[Print],[Description 1],[Category Code],[Diameter],[Height],[Sub Group Code],[Surface],[Amount 2],[Width],[Length]
                ,[Quantity Received (Base)],[Item Specification],'' [Origin of Material],[Item Name],[Order Line No_],[Date of Manufacture],[Test Result],[QA Comments],'' [Service Order No_],[Unit Price],[Unit Average],'' [Source Code]
                FROM [Purchase Return Order Line] WHERE [Document No_] = N'${AccessData.IsDBNULL(itemSelect.No_, '')}';
                DELETE FROM [Purchase Return Order Header] WHERE [RowID] = ${itemSelect.RowID};
                DELETE FROM [Purchase Return Order Line] WHERE [Document No_] = N'${AccessData.IsDBNULL(itemSelect.No_, '')}';`;

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            // ResetValueColumn();
            await GetListDef(PageF);
            setNotic({
                result: "success",
                message: `Bạn đã xóa ${itemSelect.No_.toString()} thành công!!!`,
            });
            RollBackMainPage();
            setLoading(false);
            return { status: "success" };

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xóa ${pC.value[0]}`,
            });
        }
        setLoading(false);
    };

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700"
                    title={<IoIosTrash size={18} color="#fff" title="Xóa dữ liệu" />}
                    opens="delete-row"
                />

                <Modal.Body
                    name="delete-row"
                    title="Xóa dữ liệu"
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa dữ liệu {itemSelect.No_}{" "}
                        không???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default PurchaseReturnDeleteRow;
