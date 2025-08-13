import AccessData from "../../../AccessData/AccessData";
 const GetExchangeRate = async ({currencyCode, rateDate,idsql,pwsql}) => {
    //console.log(currencyCode==="");
    if(currencyCode==="") {
      return 1;
    }
    else {
      let q = `select [Relational Exch_ Rate Amount] [RelationExchRate], [Exchange Rate Amount] [ExchRate] 
    from [Currency Exchange Rate] 
    where '${rateDate}' >=[Starting Date] and [Currency Code] = '${currencyCode}' 
    Order by [Starting Date] DESC`;
    let h = await AccessData.GetDataBySQL(idsql, pwsql, q);
    if(h.length>0) {
      let rate = h[0];
      return rate.RelationExchRate / (rate.ExchRate === 0 ? 1 : rate.ExchRate);
    } 
    else return 1;  
    }
  }

export default GetExchangeRate;