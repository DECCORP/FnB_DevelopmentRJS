import AccessData from "../../../AccessData/AccessData";
import Decimal from "decimal.js";
import GetLCY from "./GetLCY";
import CQMRound from "./CQMRound";
const CQMRoundWithCurrency = async ({number, fraction = 0, currencyCode = "",idsql,pwsql}) => {
    let query;    
    let LCYFraction = new Decimal(-1);
    let LCYRoundType = new Decimal(0);
    // Check if the currency code is empty or matches the local currency
    let currencyCodeValue1 = await GetLCY({idsql,pwsql});
    if (currencyCode === "" || currencyCode === currencyCodeValue1) {
        if (LCYFraction.equals(-1)) {
            //query = Query.From("Currency").Where("Code").Is(GetLCY());
            query = `select [Amount Rounding Precision], [Invoice Rounding Type] from [Currency] 
            where [Code] = '${currencyCodeValue1}'`
            // LCYFraction = parseFloat(query.Value("Amount Rounding Precision"));
            // LCYRoundType = parseFloat(query.Value("Invoice Rounding Type"));
            let data = await AccessData.GetDataTable(idsql, pwsql, query);
            if(data){
              LCYFraction = new Decimal(data.value[0][0]["Amount Rounding Precision"]);
              LCYRoundType = new Decimal(data.value[0][0]["Invoice Rounding Type"]);


            }
          }
        if (fraction === 0) {        
            fraction = LCYFraction.toNumber();

        }     
       
     return await CQMRound({number,place:fraction,type:LCYRoundType}); 
    }
    query = `select [Amount Rounding Precision], [Invoice Rounding Type] from [Currency] where Code = '${currencyCode}'`;
    let data = await AccessData.GetDataTable(idsql, pwsql, query);    
    if(data){
      if (fraction === 0) {
        fraction = parseInt(data.value[0][0]["Amount Rounding Precision"]);
    }
    return await CQMRound({number,place:fraction,type:parseInt(data.value[0][0]["Amount Rounding Precision"])});
    } 
};

export default CQMRoundWithCurrency;