//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
import { BsBezier } from 'react-icons/bs';
import { useState } from 'react';

function DistributeItemtoCustomer({
    itemSelect,
    parentRow,
    onReloadCustomerItem
}) {
    const { id, pw } = useLocation().state.params.tb[0];

    const { setLoading, setNotic } = useAppContext();

    const handleSubmit = async () => {
        setLoading(true);              
        let check = 0;
        let error = ''; 
        let cno = AccessData.IsDBNULL(itemSelect.cBilltoCustomerNo, '');
        let docno = AccessData.IsDBNULL(itemSelect.cNo, '');
        let sqlE = "";
        if (cno === "") {
            check = 1;
            error = "Lỗi bạn chưa chọn khách hàng cần phân bổ???";
        }else if (docno === "") {
            check = 1;
            error = "Lỗi bạn chưa chọn dự án cần phân bổ???";
        } else {
            if (ListItemPDistribute && ListItemPDistribute.length > 0) {
                let s = `SELECT a.[Item No_] ItemNo,a.[Project No_] ProjectNo,a.[Vendor No_] VendorNo,a.[VISA] VISANo,a.[Unit of Measure Code] UnitofMeasureCode,
                SUM(a.[Quota]+a.[Addad Quantity]) Quota,a.[Lot No_] LotNo,a.[Responsibility Center] ResponsibilityCenter,a.Bid
                FROM [Customer Item By Project] a  
                WHERE a.[Project No_] = N'${docno}' AND a.[Bid]=0
                GROUP BY a.[Project No_],a.[Item No_],a.[Vendor No_],a.[VISA],a.[Unit of Measure Code],a.[Sales Currency Code],a.[Purchase Currency Code],a.[VAT],
                a.[Source Code],a.[VISA Date],a.[VISA Expiration Date],a.[VAT Bus_ Posting Group],a.[Lot No_],a.[VAT Prod_ Posting Group],a.[Responsibility Center],a.Bid; `;
                let h = await AccessData.GetDataTable(id, pw, s);
                let list = ([]);
                if (h) {
                    list = h.value[0];
                }
                let error = "";
                for (let i = 0; i < ListItemPDistribute.length; i++) {
                    let add = parseInt(ListItemPDistribute[i].Add);
                    let IQuota = 0;
                    IQuota = parseInt(ListItemPDistribute[i].Quota) + parseInt(ListItemPDistribute[i].AddadQuantity);
                    if (add > 0) {
                        let itemno = AccessData.IsDBNULL(ListItemPDistribute[i].ItemNo, '');
                        let sed = 0;
                        if (list) {
                            for (let j = 0; j < list.length; j++) {
                                if (list[j].ItemNo === itemno) {
                                    sed = parseInt(list[j].Quota);
                                    break;
                                }
                            }
                        }
                        if (add + sed > IQuota) {
                            error += "Hàng hóa " + itemno + " số lượng cần phân bổ vượt quá tổng số quota >" + AccessData.FormatCurrency(IQuota, 2, ",") + " .!!!\r\n";
                            check = 1;
                        } else {
                            let strcolineI = "[Item No_],[Project No_],[Vendor No_],[VISA],[Unit Price],[Unit of Measure Code],[Total Amount],[Currency Factor],";
                            strcolineI += "[Remaining Quantity],[Sales Currency Code],[Purchase Currency Code],[Winning Bid Price],[Quota],[Responsibility Center],[Source Code],";
                            strcolineI += "[Export Quality],[Addad Quantity],[Additional %],[VISA Date],[VISA Expiration Date],[Qty_ per Unit of Measure],[VAT],[Customer No_],";
                            strcolineI += "[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Amount],[Amount Including VAT],[Estimated Quantity],[Line No_],[Bid],[Status]";
                            let I = await AccessData.GetListColumnTableDatabase(id, pw, "Customer Item By Project", strcolineI);

                            let sql = I.value[0];
                            sql = sql.replaceAll("_0Project No_0_", AccessData.IsDBNULL(ListItemPDistribute[i].ProjectNo, ''));
                            sql = sql.replaceAll("_0Item No_0_", itemno);
                            sql = sql.replaceAll("_0Vendor No_0_", AccessData.IsDBNULL(ListItemPDistribute[i].VendorNo, ''));
                            sql = sql.replaceAll("_0VISA0_", AccessData.IsDBNULL(ListItemPDistribute[i].VISANo, ''));
                            sql = sql.replaceAll("_0Unit Price0_", AccessData.IsDBNULL(ListItemPDistribute[i].UnitPrice, 0));
                            sql = sql.replaceAll("_0Unit of Measure Code0_", AccessData.IsDBNULL(ListItemPDistribute[i].UnitofMeasureCode, ''));
                            sql = sql.replaceAll("_0Total Amount0_", AccessData.IsDBNULL(ListItemPDistribute[i].TotalAmount2, 0));
                            sql = sql.replaceAll("_0Remaining Quantity0_", AccessData.IsDBNULL(ListItemPDistribute[i].Add, 0));
                            sql = sql.replaceAll("_0Sales Currency Code0_", AccessData.IsDBNULL(ListItemPDistribute[i].SalesCurrencyCode, ''));
                            sql = sql.replaceAll("_0Purchase Currency Code0_", AccessData.IsDBNULL(ListItemPDistribute[i].PurchaseCurrencyCode, ''));
                            sql = sql.replaceAll("_0Currency Factor0_", AccessData.IsDBNULL(ListItemPDistribute[i].CurrencyFactor, 1));
                            sql = sql.replaceAll("_0Winning Bid Price0_", AccessData.IsDBNULL(ListItemPDistribute[i].WinningBidPrice, 0));
                            sql = sql.replaceAll("_0Quota0_", AccessData.IsDBNULL(ListItemPDistribute[i].Add, 0));
                            sql = sql.replaceAll("_0VAT0_", AccessData.IsDBNULL(ListItemPDistribute[i].VAT, 0));
                            sql = sql.replaceAll("_0Export Quality0_", 0);
                            sql = sql.replaceAll("_0Addad Quantity0_", 0);
                            sql = sql.replaceAll("_0Additional %0_", 0);
                            sql = sql.replaceAll("_0VISA Date0_", AccessData.IsDBNULL(ListItemPDistribute[i].VISADate, ''));
                            sql = sql.replaceAll("_0VISA Expiration Date0_", AccessData.IsDBNULL(ListItemPDistribute[i].VISAExpirationDate, ''));
                            sql = sql.replaceAll("_0Qty_ per Unit of Measure0_", AccessData.IsDBNULL(ListItemPDistribute[i].QtyperUnitofMeasure, 1));
                            sql = sql.replaceAll("_0VAT Bus_ Posting Group0_", AccessData.IsDBNULL(ListItemPDistribute[i].VATBusPostingGroup, ''));
                            sql = sql.replaceAll("_0VAT Prod_ Posting Group0_", AccessData.IsDBNULL(ListItemPDistribute[i].VATProdPostingGroup, ''));
                            sql = sql.replaceAll("_0VAT Amount0_", AccessData.IsDBNULL(ListItemPDistribute[i].VATAmount2, 0));
                            sql = sql.replaceAll("_0Bid0_", AccessData.IsDBNULL(ListItemPDistribute[i].Bid2, 0));
                            sql = sql.replaceAll("_0Amount Including VAT0_", AccessData.IsDBNULL(ListItemPDistribute[i].AmountIncludingVAT2, 0));
                            sql = sql.replaceAll("_0Estimated Quantity0_", AccessData.IsDBNULL(ListItemPDistribute[i].add, 0));
                            sql = sql.replaceAll("_0Line No_0_", AccessData.IsDBNULL(ListItemPDistribute[i].LineNo, 1));
                            sql = sql.replaceAll("_0Responsibility Center0_", AccessData.IsDBNULL(ListItemPDistribute[i].ResponsibilityCenter, ''));
                            sql = sql.replaceAll("_0Source Code0_", AccessData.IsDBNULL(ListItemPDistribute[i].SourceCode, ''));
                            sql = sql.replaceAll("_0Customer No_0_", cno);
                            sql = sql.replaceAll("_0Status0_", parentRow.Status);
                            sqlE += sql +";";
                        }
                    }
                }
                
            }
        }

        if (check >0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            let pC = await AccessData.SetDatabase(id, pw, sqlE);
            if (pC.value[0].toString() === 'success') {
                setNotic({
                    result: 'success',
                    message: `Bạn đã phân bổ hàng hóa cho khách hàng ${ AccessData.IsDBNULL(itemSelect.cBilltoCustomerNo, '')} thành công!!!`,
                });
                if (typeof onReloadCustomerItem === "function") {
                    onReloadCustomerItem();
                }
                setLoading(false);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể phân bổ hàng hóa cho khách hàng??? ${pC.value[0].toString()} ${sqlE}`,
                });
                setLoading(false);
            }
        }
    };
    const handleClear = async () => {
        await GetListItemPDistribute(itemSelect.cNo);
    }
    const [ListItemPDistribute, setListItemPDistribute] = useState([]);
    const GetListItemPDistribute = async (docno) => {
        setLoading(true);
        let strSQL = `SELECT SUM(t.RowID) RowID,ItemNo,ProjectNo,VendorNo,VISANo,SUM(UnitPrice) UnitPrice,UnitofMeasureCode,SUM(RemainingQuantity) RemainingQuantity,SalesCurrencyCode,PurchaseCurrencyCode,
        SUM(CurrencyFactor) CurrencyFactor,i.[Name] [Name],SUM(WinningBidPrice) WinningBidPrice,SUM(Quota) Quota,VAT,SUM(ExportQuality) ExportQuality,SUM(AddadQuantity) AddadQuantity,
        SUM(Additional) Additional,SourceCode,VISADate,VISAExpirationDate,SUM(QtyperUnitofMeasure) QtyperUnitofMeasure,VATBusPostingGroup,LotNo, 
        VATProdPostingGroup,SUM(EstimatedQuantity) EstimatedQuantity,ResponsibilityCenter,u.[Description] UOMName,SUM([LineNo]) [LineNo],SUM([Add]) [Add], 
        SUM(TotalAmount2) TotalAmount2,SUM(VATAmount2) VATAmount2,SUM(AmountIncludingVAT2) AmountIncludingVAT2,SUM(Bid2) Bid2,SUM([Added]) [Added]
        FROM(
        SELECT a.[RowID] RowID, a.[Item No_] ItemNo,a.[Project No_] ProjectNo,a.[Vendor No_] VendorNo,a.[VISA] VISANo,a.[Unit Price] UnitPrice,a.[Unit of Measure Code] UnitofMeasureCode,
        a.[Remaining Quantity] RemainingQuantity,a.[Sales Currency Code] SalesCurrencyCode,a.[Purchase Currency Code] PurchaseCurrencyCode,a.[Currency Factor] CurrencyFactor,
        a.[Winning Bid Price] WinningBidPrice,a.[Quota] Quota,a.[VAT],a.[Export Quality] ExportQuality,a.[Addad Quantity] AddadQuantity,a.[Additional %] Additional,a.[Source Code] SourceCode,
        a.[VISA Date] VISADate,a.[VISA Expiration Date] VISAExpirationDate,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[Lot No_] LotNo, 
        a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[Estimated Quantity] EstimatedQuantity,a.[Responsibility Center] ResponsibilityCenter,a.[Line No_] [LineNo],0 [Add], 
        0 as TotalAmount2, 0 as VATAmount2, 0 as AmountIncludingVAT2, 0 as Bid2, 0 [Added]
        FROM [Item By Project] a WITH(Nolock) 
        WHERE a.[Project No_] = N'${docno}' AND a.[Item No_] NOT IN (SELECT [Item No_] FROM [Customer Item By Project] WHERE [Project No_] = N'${docno}' AND [Customer No_] = N'${AccessData.IsDBNULL(itemSelect.cBilltoCustomerNo, '')}')
        UNION ALL 
        SELECT 0 RowID, a.[Item No_] ItemNo,a.[Project No_] ProjectNo,a.[Vendor No_] VendorNo,a.[VISA] VISANo,0 UnitPrice,a.[Unit of Measure Code] UnitofMeasureCode,
        0 RemainingQuantity,a.[Sales Currency Code] SalesCurrencyCode,a.[Purchase Currency Code] PurchaseCurrencyCode,0 CurrencyFactor,
        0 WinningBidPrice,0 Quota,a.[VAT],0 ExportQuality,0 AddadQuantity,0 Additional,a.[Source Code] SourceCode,
        a.[VISA Date] VISADate,a.[VISA Expiration Date] VISAExpirationDate,0 QtyperUnitofMeasure,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[Lot No_] LotNo, 
        a.[VAT Prod_ Posting Group] VATProdPostingGroup,0 EstimatedQuantity,a.[Responsibility Center] ResponsibilityCenter,0 [LineNo],0 [Add], 
        0 as TotalAmount2, 0 as VATAmount2, 0 as AmountIncludingVAT2, 0 as Bid2,SUM(a.[Quota]+a.[Addad Quantity]) [Added]
        FROM [Customer Item By Project] a WITH(Nolock) 
        WHERE a.[Project No_] = N'${docno}' AND a.[Item No_] NOT IN (SELECT [Item No_] FROM [Customer Item By Project] WHERE [Project No_] = N'${docno}' AND [Customer No_] = N'${AccessData.IsDBNULL(itemSelect.cBilltoCustomerNo, '')}')
        GROUP BY a.[Item No_],a.[Project No_],a.[Vendor No_],a.[VISA],a.[Unit of Measure Code],a.[Sales Currency Code],a.[Purchase Currency Code],a.[VAT],
        a.[Source Code],a.[VISA Date],a.[VISA Expiration Date],a.[VAT Bus_ Posting Group],a.[Lot No_],a.[VAT Prod_ Posting Group],a.[Responsibility Center]
        ) t LEFT JOIN [Item] i WITH(Nolock) ON t.[ItemNo] = i.[No_] LEFT JOIN [Unit of Measure] u WITH(Nolock) ON t.[UnitofMeasureCode] = u.[Code]
        GROUP BY ItemNo,ProjectNo,VendorNo,VISANo,UnitofMeasureCode,SalesCurrencyCode,PurchaseCurrencyCode,SourceCode,VISADate,VISAExpirationDate,
        VATBusPostingGroup,LotNo,VATProdPostingGroup,ResponsibilityCenter,u.[Description],i.[Name],t.VAT
        ORDER BY ProjectNo,ItemNo,VendorNo`;
        
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (h) {
            let list = h.value[0];
            if (list.length > 0) {
                setListItemPDistribute(list);     
            }
        }
        setLoading(false);
    }
    const DistributeItemCustomerChange = async (item, num) => {//Áp thầu không cần phân bổ, chuyển sang auto
        setLoading(true);
        if (item) {
            if (!num) {
                num = 0;
            } else {
                if (parseInt(num) < 0) {
                    num = 0;
                }
            }
            let eq = parseInt(num);
            if (parseInt(itemSelect.cJoin) > 0) {
                eq = 0;
            }
            let ttAmt = eq * parseFloat(item.WinningBidPrice);
            let VAmt = ttAmt * (parseFloat(item.VAT) / 100) * parseFloat(item.CurrencyFactor);
            let VBAmt = Math.round(ttAmt + VAmt);
            if (ListItemPDistribute) {
                let newdata = [...ListItemPDistribute]; // copy mảng mới

                for (let i = 0; i < newdata.length; i++) {
                    if (newdata[i].RowID === item.RowID) {
                        if (parseInt(num) > 0) {
                            let remainqty = parseInt(item.Quota) + parseInt(item.AddadQuantity) - parseInt(item.Added);
                            if (parseInt(num) > remainqty) {
                                setNotic({
                                    result: 'error',
                                    message: "Hàng hóa " + item.ItemNo + " số lượng cần phân bổ vượt quá tổng số lượng còn lại > " + AccessData.FormatCurrency(remainqty, 2, ",") + " .!!!",
                                });
                                setLoading(false);
                                return;
                            }
                        }

                        // Cập nhật bản sao của item
                        newdata[i] = {
                            ...newdata[i],
                            Add: eq,
                            TotalAmount2: ttAmt,
                            VATAmount2: VAmt,
                            AmountIncludingVAT2: VBAmt,
                            Bid2: parseInt(itemSelect.cJoin)
                        };
                        break;
                    }
                }

                setListItemPDistribute(newdata); // React nhận ra thay đổi và re-render    
                

            }
        }
        setLoading(false);
    }

    const LoadData = async () => {
        await GetListItemPDistribute(itemSelect.cNo);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-blue-700 hover:bg-blue-600"
                    title={<BsBezier size={18} color="#fff" title="Phân bổ hàng hóa" />}
                    opens="distribute-row"
                />
                <Modal.Body
                    name="distribute-row"
                    title={"Phân bổ hàng hóa khách hàng #" + itemSelect.cBilltoCustomerNo}
                    //closeBtn
                    titleBtn="Phân bổ"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                   <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
                        <div className="h-[450px] max-w-md:h-[300px] w-full overflow-auto pb-1 px-1">
                            <table className="table-auto w-full">
                                <thead className="sticky top-0">
                                    <tr>
                                        <th></th>
                                        <th>{"Hàng hóa"}</th>
                                        <th>{"Quota"}</th>
                                        <th>{"Slg còn lại"}</th>
                                        <th>{"ĐVT"}</th>
                                        <th>{"Slg Phân bổ"}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ListItemPDistribute && ListItemPDistribute.map((item, i) => {
                                        let cs = "";
                                        let rid = parseInt(item.Add);
                                        let remainqty = parseInt(item.Quota) + parseInt(item.AddadQuantity) - parseInt(item.Added);
                                        if (rid > 0) { cs = "trSt5"; }
                                        return (
                                            <tr className={`${cs}`} key={i}>
                                                <td className="w-9 max-w-9">{i + 1}</td>
                                                <td>{AccessData.IsDBNULL(item.ItemNo, "") + " " + AccessData.IsDBNULL(item.Name, "")}</td>
                                                <td className='text-right font-bold text-xs w-20 max-w-20'>{AccessData.FormatCurrency(item.Quota, 2, ',')}</td>
                                                <td className='text-red-600 text-right font-bold text-xs w-20 max-w-20'>{AccessData.FormatCurrency(remainqty, 2, ',')}</td>
                                                <td className="w-16 max-w-16">{AccessData.IsDBNULL(item.UOMName, "")}</td>
                                                <td className="w-28 max-w-28 text-red-600 font-bold">
                                                    <input className="input3 focus:border-[#8ad3fb] focus:border-[2px] text-right bg-[#deffe6]" id={"itb" + i} type="number" value={rid} 
                                                        onChange={(e) => { DistributeItemCustomerChange(item, parseInt(e.target.value)); }} />
                                                    </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                   </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default DistributeItemtoCustomer;
