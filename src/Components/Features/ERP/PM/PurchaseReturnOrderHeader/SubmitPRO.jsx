import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function SubmitPRO({ itemSelect, GetListDef, ReloadDataSelected, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  const tbLine = "Purchase Return Order Line";
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if(!itemSelect || itemSelect.No_==="" || itemSelect.RowID<1){
      ms="Lỗi bạn chưa chọn dữ liệu để Phê duyệt";
    }else if(itemSelect.Status>1){
      ms="Lỗi trạng thái đơn hàng không thể Phê duyệt";
    } else {
      let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
      let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", "", "", "", "", "-1", "-1", "", 0, 6, itemSelect.No_, 0);
      let strSQL = `SELECT 
                    a.[No_] [No]
                    ,SUM(a.[Quantity]*a.[Qty_ per Unit of Measure]) Quantity
                    ,i.[Name] ItemName                   
                    --,SUM((a.[Quantity]-a.[Return Qty_ Shipped])*a.[Qty_ per Unit of Measure]) ReturnQtyShipped
                    --,SUM((a.[Quantity]-a.[Return Qty_ Shipped (Base)])*a.[Qty_ per Unit of Measure]) ReturnQtyShippedBase
                    ,a.[Lot No_] [LotNo],a.[Variant Code] [VariantCode],b.[Responsibility Center] [ResponsibilityCenter],b.[Source Code] [SourceCode],b.[Location Code] [LocationCode]
                    ,i.[Nonstock],s.OrderQuantity,s.Stock StockQuantity
                  FROM [${tbLine}] a JOIN [Purchase Return Order Header] b ON a.[Document No_]=b.[No_]
                  LEFT JOIN [Item] i ON a.[No_] = i.[No_]
                  LEFT JOIN (${sqlBuff}) s ON a.[No_]=s.[ItemNo] AND b.[Responsibility Center]=s.[Responsibility Center] AND b.[Source Code]=s.[Source Code] 
                  AND b.[Location Code]=s.[Location Code] AND a.[Lot No_]=s.[Lot No_] AND a.[Variant Code] = s.[Variant Code]
                  WHERE a.[Document No_] = N'${itemSelect.No_}' AND i.[Nonstock]=0 AND a.[Document Type]!=2
                  GROUP BY a.[No_],i.[Name],a.[Lot No_],a.[Variant Code],b.[Responsibility Center],b.[Source Code],b.[Location Code],i.[Nonstock],s.OrderQuantity,s.Stock
                  ORDER BY a.[No_];`;
      let p = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (p) {
        let list = p.value[0];
        if (list.length > 0) {
          for (let i = 0; i < list.length; i++) {
            let ino = AccessData.IsDBNULL(list[i].No, "");
            let iname = AccessData.IsDBNULL(list[i].ItemName, "");
            let q = parseFloat(AccessData.IsDBNULL(list[i].Quantity, 0));
            let StockQuantity = parseFloat(AccessData.IsDBNULL(list[i].StockQuantity, 0));
            let OrderQuantity = parseFloat(AccessData.IsDBNULL(list[i].OrderQuantity, 0));
            if (q > StockQuantity - OrderQuantity) {
              ms += "Hàng hóa " + ino + " " + iname + " không đủ tồn khả dụng, " + AccessData.FormatCurrency(parseFloat(StockQuantity - OrderQuantity - q, 2, ",")) + "\r\n";
            }
          }
        } else {
          setNotic({
            result: "error",
            message: `Bạn chưa nhập chi tiết cho đơn hàng`,
          });
          setLoading(false);
          return { status: "success" };
        }
      }
    }
    if(ms !== "") {
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
      return { status: "success" };
    }
    else{
      let h = await AccessData.APISubmitPRO(idsql, pwsql, itemSelect.No_, userID);
      if (h) {
        code = h.code[0];
        ms = h.message[0];
      }
      if (code === 100 || code === 200) {
        await ReloadDataSelected(itemSelect.No_);
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã Phê duyệt ${itemSelect.No_} thành công`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: ms,
        });
        setLoading(false);
      }
    }
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Phê duyệt"} 
        HandleButtonClick={handleSubmit} 
        params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default SubmitPRO;
