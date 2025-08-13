import AccessData from "../../../AccessData/AccessData";
import Decimal from "decimal.js";
import GetLCY from "./GetLCY";
import RoundToEven from "./RoundToEven";
const RoundWithCurrency = async ({ number, fraction = 0, currencyCode = "", idsql, pwsql }) => {
    let query;
    let LCYFraction = new Decimal(-1);
    let LCYRoundType = new Decimal(0);
    // Check if the currency code is empty or matches the local currency
    let currencyCodeValue1 = await GetLCY({ idsql, pwsql });
    if (currencyCode === "" || currencyCode === currencyCodeValue1) {
        if (LCYFraction.equals(-1)) {
            //query = Query.From("Currency").Where("Code").Is(GetLCY());
            query = `select [Amount Rounding Precision], [Invoice Rounding Type] from [Currency] 
            where [Code] = '${currencyCodeValue1}'`
            // LCYFraction = parseFloat(query.Value("Amount Rounding Precision"));
            // LCYRoundType = parseFloat(query.Value("Invoice Rounding Type"));
            let data = await AccessData.GetDataTable(idsql, pwsql, query);
            if (data) {
                LCYFraction = new Decimal(data.value[0][0]["Amount Rounding Precision"]);
                LCYRoundType = new Decimal(data.value[0][0]["Invoice Rounding Type"]);
            }
        }
        if (fraction === 0) {
            fraction = LCYFraction.toNumber();
        }
        // switch (LCYRoundType) {
        //     case -1:
        //         return parseFloat(number.toFixed(fraction)); // MidpointRounding.AwayFromZero
        //     case 1:
        //         return Math.round(number * Math.pow(10, fraction)) / Math.pow(10, fraction); // MidpointRounding.ToEven
        //     default:
        //         return parseFloat(number.toFixed(fraction));
        // }
        switch (LCYRoundType) {
            case 1:
                return Math.round(number * Math.pow(10, fraction)) / Math.pow(10, fraction); // MidpointRounding.AwayFromZero
            case -1:
                return RoundToEven(number, fraction)// MidpointRounding.ToEven
            default:
                return parseFloat(number.toFixed(fraction));
        }
    }
    query = `select [Amount Rounding Precision], [Invoice Rounding Type] from [Currency] where Code = '${currencyCode}'`;
    let data = await AccessData.GetDataTable(idsql, pwsql, query);
    if (data) {
        if (fraction === 0) {
            fraction = parseInt(data.value[0][0]["Amount Rounding Precision"]);
        }
        // switch (parseInt(data.value[0][0]["Invoice Rounding Type"])) {
        //     case -1:
        //         return parseFloat(number.toFixed(fraction)); // MidpointRounding.AwayFromZero
        //     case 1:
        //         return Math.round(number * Math.pow(10, fraction)) / Math.pow(10, fraction); // MidpointRounding.ToEven
        //     default:
        //         return parseFloat(number.toFixed(fraction));
        // }
        switch (parseInt(data.value[0][0]["Invoice Rounding Type"])) {
            case 1:
                return Math.round(number * Math.pow(10, fraction)) / Math.pow(10, fraction); // MidpointRounding.AwayFromZero
            case -1:
                return RoundToEven(number, fraction)// MidpointRounding.ToEven
            default:
                return parseFloat(number.toFixed(fraction));
        }
    }
};

export default RoundWithCurrency;