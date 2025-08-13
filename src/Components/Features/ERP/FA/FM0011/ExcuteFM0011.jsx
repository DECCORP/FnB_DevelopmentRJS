import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Report from "../../../../Views/Reports/Report";
import ModalPrint from "../../../../Common/ModalPrint";
import { useState } from "react";
import moment from "moment";
import Pagination from "../../../../Views/Pagination/Pagination";

function ExcuteFM0011({
  itemSelect,
  ResetFilter
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, PageRecord:PageRecord } = location.state.params.tb[0];

  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [PageF, setPageF] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if (!itemSelect) {
      code = "error";
      ms = "Lỗi chưa chọn dữ liệu";
    }
    else if (!itemSelect.FFSourceCode||itemSelect.FFSourceCode==="") {
      code = "error";
      ms = "Lỗi chưa chọn chi nhánh";
    }
    if (code !== "") {
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
      return false;
    }
    else {
      // let strSQL = `EXEC [FM0011] N'${AccessData.IsDBNULL(itemSelect.FFSourceCode, "")}',
      //   N'${AccessData.IsDBNULL(itemSelect.FFGLAccount, "")}',
      //   N'${AccessData.IsDBNULL(itemSelect.FFBalGLAccount, "")}',
      //   N'${AccessData.IsDBNULL(itemSelect.FFAccountNo, "")}',
      //   '${AccessData.IsDBNULL(itemSelect.FFFromDate, "")} 0:0:0.0',
      //   '${AccessData.IsDBNULL(itemSelect.FFToDate, "")} 23:59:59.999';`;      
      // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      // if (h) {
      //   let list = h.value[0];
      //   if(list && list.length > 0)
      //   {          
      //     setListDef(list);
      //     let p = 1;
      //     let fp = 0;
      //     if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
      //     let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
      //     setListDefFilter(list2);
      //     setListRecord(list.length);
      //     setFrRecord(parseInt((fp * PageRecord) + 1));
      //     let tr = parseInt(PageRecord * p);
      //     if (tr > list.length) { tr = list.length; }
      //     setToRecord(tr);          
      //   }
      // }
      let strSQL = `[FM0011]`;
      let Params = ` N'${AccessData.IsDBNULL(itemSelect.FFSourceCode, "")}',
        N'${AccessData.IsDBNULL(itemSelect.FFGLAccount, "")}',
        N'${AccessData.IsDBNULL(itemSelect.FFBalGLAccount, "")}',
        N'${AccessData.IsDBNULL(itemSelect.FFAccountNo, "")}',
        '${AccessData.IsDBNULL(itemSelect.FFFromDate, "")} 0:0:0.0',
        '${AccessData.IsDBNULL(itemSelect.FFToDate, "")} 23:59:59.999'`;
      let h = await AccessData.APIExcuteStored(idsql, pwsql, strSQL,Params,0);
      if(h){
        let code2 = parseInt(h.code[0]);
        if(code2===100 ||code2===200){
          let list = h.data[0];
          if (list && list.length > 0) {
            setListDef(list);
            let p = 1;
            let fp = 0;
            if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDefFilter(list2);
            setListRecord(list.length);
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if (tr > list.length) { tr = list.length; }
            setToRecord(tr);
          }
        }
        else{
          setNotic({
            result: "error",
            message: code2 +" " +h.message[0],
          });
        }
      }
    }
    setLoading(false);
  };
  


  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listDef.length) {
      fp = Math.ceil((listDef.length / PageRecord)) - 1;
      p = listDef.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPageF(p);
    let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
    setListDefFilter(list2);
    setFrRecord(parseInt((fp * PageRecord) + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listDef.length) { tr = listDef.length; }
    setToRecord(tr);
    setLoading(false);
  }
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  }

  const GeneralInfo = () => {
    return (
      <>      
        <div className='flex flex-row w-full h-6 justify-center item-center'>
          <label className='font-normal'>{`Từ ngày: ${moment(itemSelect.FFFromDate).format("DD/MM/YYYY")} đến ngày: ${moment(itemSelect.FFToDate).format("DD/MM/YYYY")}`}</label>
        </div>  
      </>
    );
  }
     
          
  const HeaderRow = () => {
    return (
        <>
          <tr>
            <th className={`text-center ${ListWColumn.col3}`}>{`STT`}</th>
            <th className={`text-center ${ListWColumn.col8}`}>{`Ngày`}<br/>{`chứng từ`}</th>
            <th className={`text-center ${ListWColumn.col8}`}>{`Ngày`}<br/>{`ghi sổ`}</th>
            <th className={`text-center ${ListWColumn.col5}`}>{`Số`}<br/>{`chứng từ`}</th>
            <th className={`text-center ${ListWColumn.col5}`}>{`Số`}<br/>{`hóa đơn`}</th>
            <th className={`text-center ${ListWColumn.col20}`}>{`Diễn giải`}</th>
            <th className={`text-center ${ListWColumn.col5}`}>{`Tài khoản`}</th>
            <th className={`text-center ${ListWColumn.col5}`}>{`TK Đ.ứng`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`PS Nợ`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`PS Có`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Cuối kỳ Nợ`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Cuối kỳ Có`}</th>
          </tr>     
        </>
      );
  }

  const ListWColumn = AccessData.ListWColumn;
  function GenerateRowsPrint(list) {
    return list.reduce(
      (acc, item, i) => {
        let Type = parseInt(AccessData.IsDBNULL(item.Type, 0));
        let cs = "";
        let GLAccountNo = AccessData.IsDBNULL(item.GLAccountNo, "");        
        let PrevGLAccountNo = "-1";
        let NextGLAccountNo = 0;
        let checkPrevGLAN = 0;
        if(i>0){
          PrevGLAccountNo = AccessData.IsDBNULL(list[i-1].GLAccountNo, "");
        }  
        let ResultSumGLAccount = null; 
        if(GLAccountNo!==PrevGLAccountNo){
          PrevGLAccountNo = GLAccountNo;
          checkPrevGLAN = 1;
          ResultSumGLAccount = ConsolidateGLAccount(GLAccountNo,listDef);
          // if(ResultSumGLAccount!==null){
          //   if(ResultSumGLAccount.EndDebit - ResultSumGLAccount.EndCredit >=0){
          //     acc.EndD = ResultSumGLAccount.EndDebit - ResultSumGLAccount.EndCredit;
          //   }
          //   else{
          //     acc.EndC = Math.abs(ResultSumGLAccount.EndDebit - ResultSumGLAccount.EndCredit);
          //   }
          // }
        }
        if (i > 0 && i < list.length-1) {
          if(GLAccountNo !== AccessData.IsDBNULL(list[i + 1].GLAccountNo, "")){
            NextGLAccountNo = 1;
          }
        }else if (i+1 === list.length){
          NextGLAccountNo = 1;
        }
        let AccountNo = AccessData.IsDBNULL(item.AccountNo, "");
        let DebitAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.DebitAmountLCY, 0)));
        let CreditAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.CreditAmountLCY, 0)));
        let BeginDebitAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.BeginDebitAmountLCY, 0)));
        let BeginCreditAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.BeginCreditAmountLCY, 0)));
        let BeginDebitAccountNo = 0;
        let BeginCrebitAccountNo = 0;
        if(BeginDebitAmountLCY-BeginCreditAmountLCY>=0){
          BeginDebitAccountNo = Math.abs(BeginDebitAmountLCY-BeginCreditAmountLCY);
          BeginCrebitAccountNo = 0;
        }
        else{
          BeginDebitAccountNo = 0;
          BeginCrebitAccountNo = Math.abs(BeginDebitAmountLCY-BeginCreditAmountLCY);
        }
        let PrevAccountNo = "-1";
        if(i>0){
          PrevAccountNo = AccessData.IsDBNULL(list[i-1].AccountNo, "");
        }
        let NextAccountNo = "-2";
        if(i>0 && i < list.length - 1){
          NextAccountNo = AccessData.IsDBNULL(list[i+1].AccountNo, "");
        }
        if (AccountNo !== PrevAccountNo) {
          acc.SumCredit = CreditAmountLCY;
          acc.SumDebit = DebitAmountLCY;
          acc.BeginDebitAccount = BeginDebitAccountNo;
          acc.BeginCrebitAccount = BeginCrebitAccountNo;
        } else {
          acc.SumCredit += CreditAmountLCY;
          acc.SumDebit += DebitAmountLCY;
        }
        if (acc.BeginDebitAccount + acc.SumDebit - acc.BeginCrebitAccount - acc.SumCredit >= 0) {
          acc.EndDebitAccount = Math.abs(acc.BeginDebitAccount + acc.SumDebit - acc.BeginCrebitAccount - acc.SumCredit);
          acc.EndCrebitAccount = 0;
        } else {
          acc.EndCrebitAccount = Math.abs(acc.BeginDebitAccount + acc.SumDebit - acc.BeginCrebitAccount - acc.SumCredit);
          acc.EndDebitAccount = 0;
        }
        if(Type===1){
          cs = "font-bold";
          let BeginD = 0;
          let BeginC = 0;
          if(ResultSumGLAccount!==null){
            if(ResultSumGLAccount.BeginDebit - ResultSumGLAccount.BeginCredit >=0){
              BeginD = ResultSumGLAccount.BeginDebit - ResultSumGLAccount.BeginCredit;
            }
            else{
              BeginC = Math.abs(ResultSumGLAccount.BeginDebit - ResultSumGLAccount.BeginCredit);
            }
          }

          acc.rowsP.push(
            <>
              {checkPrevGLAN > 0 ?
                <>
                  <tr key={"tk"+i}>
                    <td colSpan={8} className={`${ListWColumn.col54} ${cs}`}>{"Tài khoản: " + GLAccountNo +" - " + AccessData.IsDBNULL(item.GLAccountName, "")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                  </tr>
                  <tr key={"sdtkdk"+i}>
                    <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư tài khoản đầu kỳ:"}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginD, 0, ",")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginC, 0, ",")}</td>
                  </tr>
                </>
                : <></>}
              <tr key={"dt"+i}>
                <td colSpan={5} className={`text-center ${ListWColumn.col24} ${cs}`}>{AccountNo}</td>
                <td colSpan={3} className={`${ListWColumn.col30} ${cs}`}>{AccessData.IsDBNULL(item.AccountName, "")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginDebitAccountNo, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginCrebitAccountNo, 0, ",")}</td>
              </tr>
            </>
          );
        }   
        else if(Type===2){
          acc.Sindex++;
          acc.rowsP.push(
            <tr key={"sps"+i}>
              <td className={`${ListWColumn.col3} ${cs}`}>{acc.Sindex}</td>
              <td className={`${ListWColumn.col8} ${cs}`}>{moment(item.DocumentDate).format("DD/MM/YYYY")}</td>
              <td className={`${ListWColumn.col8} ${cs}`}>{moment(item.PostingDate).format("DD/MM/YYYY")}</td>
              <td className={`${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.DocumentNo, "")}</td>
              <td className={`${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.ExternalDocumentNo, "")}</td>
              <td className={`${ListWColumn.col20} ${cs}`}>{AccessData.IsDBNULL(item.Description, "")}</td>
              <td className={`text-center ${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.GLAccountNo, "")}</td>
              <td className={`text-center ${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.BalAccountNo, "")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(item.DebitAmountLCY, 0, ",")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(item.CreditAmountLCY, 0, ",")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndDebitAccount, 0, ",")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndCrebitAccount, 0, ",")}</td>
            </tr>
          );
        }   
        // else if(Type===3 && AccountNo !== NextAccountNo){      
        if(AccountNo !== NextAccountNo){              
          cs = "font-bold"; 
          acc.EndCreditGLAN += acc.EndCrebitAccount;
          acc.EndDebitGLAN += acc.EndDebitAccount;          
          let SumEndDGLNo = 0;
          let SumEndCGLNo = 0;
          if (acc.EndDebitGLAN - acc.EndCreditGLAN >= 0) {
            SumEndDGLNo = acc.EndDebitGLAN - acc.EndCreditGLAN;
          } else {
            SumEndCGLNo = Math.abs(acc.EndDebitGLAN - acc.EndCreditGLAN);
          }
          if (NextGLAccountNo > 0) {
            acc.EndDebitGLAN = 0;
            acc.EndCreditGLAN = 0;
          }
          acc.rowsP.push(
            <>
              <tr key={"tps"+i}>
                <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Tổng phát sinh:"}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.SumDebit, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.SumCredit, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
              </tr>
              <tr key={"sdck"+i}>
                <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư cuối kỳ:"}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndDebitAccount, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndCrebitAccount, 0, ",")}</td>
              </tr>
              {NextGLAccountNo>0?
                <tr key={"sdtkck"+i}>
                  <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư tài khoản cuối kỳ:"}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(SumEndDGLNo, 0, ",")}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(SumEndCGLNo, 0, ",")}</td>
                </tr>
              :<></>}
            </>
          );
        }   

        return acc;
      },
      {
        rowsP: [],
        SumCredit:0,
        SumDebit:0,
        BeginDebitAccount:0,
        BeginCrebitAccount:0,
        EndDebitAccount:0,
        EndCrebitAccount:0,
        EndDebitGLAN: 0,
        EndCreditGLAN: 0,
        Sindex:0,
        EndD:0,
        EndC:0
      }
    );
  }
  function GenerateRowsShow(list) {
    return list.reduce(
      (acc, item, i) => {
        let Type = parseInt(AccessData.IsDBNULL(item.Type, 0));
        let cs = "";
        let AccountNo = AccessData.IsDBNULL(item.AccountNo, "");
        let GLAccountNo = AccessData.IsDBNULL(item.GLAccountNo, "");        
        let PrevGLAccountNo = "-1";        
        let NextGLAccountNo = 0;
        let checkPrevGLAN = 0;
        if(i>0){
          PrevGLAccountNo = AccessData.IsDBNULL(list[i-1].GLAccountNo, "");
        }
        let ResultSumGLAccount = null;
        if(GLAccountNo!==PrevGLAccountNo){
          PrevGLAccountNo = GLAccountNo;
          checkPrevGLAN = 1;
          ResultSumGLAccount = ConsolidateGLAccount(GLAccountNo,listDef);
          // if(ResultSumGLAccount!==null){
          //   if(ResultSumGLAccount.EndDebit - ResultSumGLAccount.EndCredit >=0){
          //     acc.EndD = ResultSumGLAccount.EndDebit - ResultSumGLAccount.EndCredit;
          //   }
          //   else{
          //     acc.EndC = Math.abs(ResultSumGLAccount.EndDebit - ResultSumGLAccount.EndCredit);
          //   }
          // }
        }
        if (i > 0 && i < list.length-1) {
          if(GLAccountNo !== AccessData.IsDBNULL(list[i + 1].GLAccountNo, "")){
            NextGLAccountNo = 1;
          }
        }else if (i+1 === list.length){
          NextGLAccountNo = 1;
        }
        let DebitAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.DebitAmountLCY, 0)));
        let CreditAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.CreditAmountLCY, 0)));

        let BeginDebitAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.BeginDebitAmountLCY, 0)));
        let BeginCreditAmountLCY = Math.abs(parseFloat(AccessData.IsDBNULL(item.BeginCreditAmountLCY, 0)));
        let BeginDebitAccountNo = 0;
        let BeginCrebitAccountNo = 0;
        if (BeginDebitAmountLCY - BeginCreditAmountLCY >= 0) {
          BeginDebitAccountNo = Math.abs(BeginDebitAmountLCY - BeginCreditAmountLCY);
          BeginCrebitAccountNo = 0;
        } else {
          BeginDebitAccountNo = 0;
          BeginCrebitAccountNo = Math.abs(BeginDebitAmountLCY - BeginCreditAmountLCY);
        }

        let NextAccountNo = "-1";
        if (i > 0 && i < list.length - 1) {
          NextAccountNo =AccessData.IsDBNULL(list[i + 1].AccountNo, "");
        }
        
        if (Type === 1) {
          cs = "font-bold";
          acc.Sindex = 0;
          acc.SumDebit = 0;
          acc.SumCredit = 0;
          acc.BeginDebitAccount = BeginDebitAccountNo;
          acc.BeginCrebitAccount = BeginCrebitAccountNo;
          acc.EndDebitAccount = BeginDebitAccountNo;
          acc.EndCrebitAccount = BeginCrebitAccountNo;
          let BeginD = 0;
          let BeginC = 0;
          if(ResultSumGLAccount!==null){
            if(ResultSumGLAccount.BeginDebit - ResultSumGLAccount.BeginCredit >=0){
              BeginD = ResultSumGLAccount.BeginDebit - ResultSumGLAccount.BeginCredit;
            }
            else{
              BeginC = Math.abs(ResultSumGLAccount.BeginDebit - ResultSumGLAccount.BeginCredit);
            }
          }

          acc.rowsS.push(
            <>
              {checkPrevGLAN > 0 ?
                <>
                  <tr key={"tk"+i}>
                    <td colSpan={8} className={`${ListWColumn.col54} ${cs}`}>{"Tài khoản: " + GLAccountNo +" - " + AccessData.IsDBNULL(item.GLAccountName, "")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{" "}</td>
                  </tr>
                  <tr key={"sdtkdk"+i}>
                    <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư tài khoản đầu kỳ:"}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginD, 0, ",")}</td>
                    <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginC, 0, ",")}</td>
                  </tr>
                </>
                : <></>}
              <tr key={"dt"+i}>
                <td colSpan={5} className={`text-center ${ListWColumn.col24} ${cs}`}>{AccountNo}</td>
                <td colSpan={3} className={`${ListWColumn.col30} ${cs}`}>{AccessData.IsDBNULL(item.AccountName, "")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginDebitAccountNo, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(BeginCrebitAccountNo, 0, ",")}</td>
              </tr>
            </>
          );
        }
        else if (Type === 2) {
          acc.Sindex++;
          acc.SumDebit += DebitAmountLCY;
          acc.SumCredit += CreditAmountLCY;
          if (acc.BeginDebitAccount + acc.SumDebit - acc.BeginCrebitAccount - acc.SumCredit >= 0) {
            acc.EndDebitAccount = Math.abs(acc.BeginDebitAccount + acc.SumDebit - acc.BeginCrebitAccount - acc.SumCredit);
            acc.EndCrebitAccount = 0;
          } else {
            acc.EndCrebitAccount = Math.abs(acc.BeginDebitAccount + acc.SumDebit - acc.BeginCrebitAccount - acc.SumCredit);
            acc.EndDebitAccount = 0;
          }
          
          acc.EndCreditGLAN += acc.EndCrebitAccount;
          acc.EndDebitGLAN += acc.EndDebitAccount;

          acc.rowsS.push(
            <tr key={"sps"+i}>
              <td className={`${ListWColumn.col3} ${cs}`}>{acc.Sindex}</td>
              <td className={`${ListWColumn.col8} ${cs}`}>{moment(item.DocumentDate).format("DD/MM/YYYY")}</td>
              <td className={`${ListWColumn.col8} ${cs}`}>{moment(item.PostingDate).format("DD/MM/YYYY")}</td>
              <td className={`${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.DocumentNo, "")}</td>
              <td className={`${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.ExternalDocumentNo, "")}</td>
              <td className={`${ListWColumn.col20}`}>{AccessData.IsDBNULL(item.Description, "")}</td>
              <td className={`text-center ${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.GLAccountNo, "")}</td>
              <td className={`text-center ${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.BalAccountNo, "")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(DebitAmountLCY, 0, ",")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(CreditAmountLCY, 0, ",")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndDebitAccount, 0, ",")}</td>
              <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndCrebitAccount, 0, ",")}</td>
            </tr>
          );
        }
        // else if (Type === 3 && AccountNo !== NextAccountNo) {
        if (AccountNo !== NextAccountNo) {
          cs = "font-bold"; 
          acc.EndCreditGLAN += acc.EndCrebitAccount;
          acc.EndDebitGLAN += acc.EndDebitAccount;
          let SumEndDGLNo = 0;
          let SumEndCGLNo = 0;
          if (acc.EndDebitGLAN - acc.EndCreditGLAN >= 0) {
            SumEndDGLNo = acc.EndDebitGLAN - acc.EndCreditGLAN;
          } else {
            SumEndCGLNo = Math.abs(acc.EndDebitGLAN - acc.EndCreditGLAN);
          }
          if (NextGLAccountNo > 0) {
            acc.EndDebitGLAN = 0;
            acc.EndCreditGLAN = 0;
          }

          acc.rowsS.push(
            <>
              <tr key={"tps"+i}>
                <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Tổng phát sinh:"}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.SumDebit, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.SumCredit, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
              </tr>
              <tr key={"sdck"+i}>
                <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư cuối kỳ:"}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndDebitAccount, 0, ",")}</td>
                <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(acc.EndCrebitAccount, 0, ",")}</td>
              </tr>
              {NextGLAccountNo>0?
                <tr key={"sdtkck"+i}>
                  <td colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư tài khoản cuối kỳ:"}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(SumEndDGLNo, 0, ",")}</td>
                  <td className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(SumEndCGLNo, 0, ",")}</td>
                </tr>
              :<></>}
            </>
          );
        }

        return acc;
      },
      {
        rowsS: [],
        Sindex: 0,
        SumDebit: 0,
        SumCredit: 0,
        BeginDebitAccount: 0,
        BeginCrebitAccount: 0,
        EndDebitAccount: 0,
        EndCrebitAccount: 0,
        EndDebitGLAN: 0,
        EndCreditGLAN: 0,
        EndD:0,
        EndC:0
      }
    );
  }

  const ConsolidateGLAccount = (GLAccount,List) => {
    let result = { BeginDebit: 0,BeginCredit:0//, EndDebit: 0,EndCredit:0 

    };
    if(List && List.length >0){
      let list2 = List.filter((item, i) => {
        return AccessData.IsDBNULL(item.GLAccountNo,"")===AccessData.IsDBNULL(GLAccount,"") && (parseInt(AccessData.IsDBNULL(item.Type,0))===1
         //|| parseInt(AccessData.IsDBNULL(item.Type,0))===3
        );
      });
      if (list2 && list2.length > 0) {
        let a = 0;
        let b = 0;
        for (let i = 0; i < list2.length; i++) {
          if (parseInt(AccessData.IsDBNULL(list2[i].Type,0)) === 1) {
            a += parseFloat(AccessData.IsDBNULL(list2[i].BeginDebitAmountLCY));
            b += parseFloat(AccessData.IsDBNULL(list2[i].BeginCreditAmountLCY));
          }
          // if (parseInt(AccessData.IsDBNULL(list2[i].Type,0)) === 3) {
          //   c += parseFloat(AccessData.IsDBNULL(list2[i].EndDebitAmountLCY));
          //   d += parseFloat(AccessData.IsDBNULL(list2[i].EndCreditAmountLCY));
          // }
        }
        result.BeginDebit = Math.abs(a);
        result.BeginCredit = Math.abs(b);
        // result.EndDebit = Math.abs(c);
        // result.EndCredit = Math.abs(d);
      }
    }
    return result;
  }

  const { rowsP,EndDebitGLAN,EndCreditGLAN } = GenerateRowsPrint(listDef);
  const { rowsS } = GenerateRowsShow(listDefFilter);
  // const SummaryRow = () => {
  //   let cs = "font-bold";
  //   return (
  //     <tr>
  //       <th colSpan={8} className={`text-right ${ListWColumn.col54} ${cs}`}>{"Số dư tài khoản cuối kỳ:"}</th>
  //       <th className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</th>
  //       <th className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(0, 0, ",")}</th>
  //       <th className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(EndDebit, 0, ",")}</th>
  //       <th className={`text-right ${ListWColumn.col10} ${cs}`}>{AccessData.FormatCurrency(EndCredit, 0, ",")}</th>
  //     </tr>
  //   );
  // }
  const FooterRow = () => {
    return (
        <div className='flex flex-row w-full justify-around'>
          <div className='flex flex-row flex-wrap justify-center'>
            <label className='text-center w-full'>{` `}</label>
            <label className='text-center'><b>{`Giám Đốc`}</b>
              <br />
              <span className='italic'>{`(Phê duyệt)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.UserName3, "")}</span>
            </label>
          </div>
          <div className='flex flex-row flex-wrap justify-center'>
            <label className='text-center w-full'>{` `}</label>
            <label className='text-center'><b>{`P.KT-TC`}</b>
              <br />
              <span className='italic'>{`(Ký, họ tên)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.UserName2, "")}</span>
            </label>
          </div>
          <div className='flex flex-row flex-wrap justify-center'>
            <label className='text-center w-full italic'>{`Ngày ${moment(new Date()).date()} tháng ${moment(new Date()).month()} năm ${moment(new Date()).year()}`}</label>
            <label className='text-center'><b>{`Người lập`}</b>
              <br />
              <span className='italic'>{`(Ký, họ tên)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.PurchaserName, "")}</span>
            </label>
          </div>
        </div>
      );
  }
  const LoadData = async () => {
    setListDef([]);
    setListDefFilter([]);
    if(await handleSubmit()===false){
      return false;
    }
  }

  return (
    <>
      <ModalPrint>
        <ModalPrint.Open
          className="cursor-pointer bg-blue-800 hover:bg-blue-700 py-[5px] px-5 text-white text-sm font-medium rounded-md"
          title={"Thực hiện"}
          opens="printing"
        ></ModalPrint.Open> 
          <ModalPrint.Body
            name="printing"
            title="In phiếu"
            handleLoad={LoadData}
            loadData={true}
          >
            <>
              <Report type={0} hideClose={1} namereport={"SỔ CHI TIẾT TÀI KHOẢN THEO ĐỐI TƯỢNG"} Title={"SỔ CHI TIẾT TÀI KHOẢN THEO ĐỐI TƯỢNG"} params={{}} codereport={"FM0011"}
                ContentShow={
                  <>
                    {GeneralInfo()}
                    <div className='flex flex-row w-full h-2 justify-center item-center'></div>
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:hidden'>
                      <div className='flex flex-row w-full'>
                        <div className='flex ml-auto'>
                          <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                      </div>
                      <div className={` w-full overflow-auto my-2 py-2 flex items-start`}>
                        <table border="1" id="TableReport" cellPadding="5" className="w-full h-auto print:table table-auto border-collapse">
                          <thead>
                            {HeaderRow()}
                          </thead>
                          {listDef && listDef.length > 0 ?
                            <tbody>
                              {/* {SumRow1()} */}
                              {rowsS}
                            </tbody>
                            : <></>}
                          {/* {listDef && listDef.length > 0 ?
                            <thead>
                              {SummaryRow()}
                            </thead>
                            : <></>} */}
                        </table>
                      </div> 
                      <div className='flex flex-row w-full h-4'></div>
                      {FooterRow()}
                    </div>                    
                  </>
                }
                ContentPrint={
                  <>                    
                    {GeneralInfo()}
                    <div className='flex flex-row w-full h-2 justify-center item-center'></div>
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:block'>
                      <table border="1" id="TableReport" cellPadding="5" className="w-full h-auto print:table table-auto border-collapse">
                        <thead>
                          {HeaderRow()}
                        </thead>
                        {listDef && listDef.length > 0 ?
                            <tbody>
                              {/* {SumRow1()} */}
                              {rowsP}
                            </tbody>
                          : <></>}
                        {listDef && listDef.length > 0 ?
                          <thead>
                            {/* {SummaryRow()} */}
                          </thead>
                          : <></>}   
                      </table>
                      <div className='flex flex-row w-full h-4'></div>
                      {FooterRow()}
                    </div>                    
                  </>
                }
              />
            </>
          </ModalPrint.Body>
      </ModalPrint>
    </>
  );
}
export default ExcuteFM0011;
