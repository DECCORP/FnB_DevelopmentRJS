import AccessData from "../../../AccessData/AccessData";
import Decimal from "decimal.js";

const RoundAmt = async ({ number, num_digits = 2, currencyCode = "", iRoundingMethod = 1, idsql, pwsql }) => {
    let query;
    if (currencyCode === '') {
        query = `select [Amount Rounding Precision], [Invoice Rounding Type] [InvoiceRoundingType] from [Currency] 
    where [LCY Currency] =1`
    }
    else {
        query = `select [Amount Rounding Precision], [Invoice Rounding Type] [InvoiceRoundingType] from [Currency] 
    where [Code] = '${currencyCode}'`
    }
    let data = await AccessData.GetDataBySQL(idsql, pwsql, query);
    if (data.length > 0) {
        iRoundingMethod = data[0].InvoiceRoundingType;
    }
    switch (iRoundingMethod) {
        case 0:
            // MidpointRounding.AwayFromZero: This rounds away from zero.
            return parseFloat(number.toFixed(num_digits));

        case 1:
            // MidpointRounding.ToEven: This rounds towards the nearest even number (Banker's Rounding).
            return Math.round(number * Math.pow(10, num_digits)) / Math.pow(10, num_digits);

        case 2:
            // Custom rounding (similar to MidpointRounding.AwayFromZero but with adjustment).
            let num3 = 1
            num3 = num_digits !== 0 ? new Decimal(Math.pow(10, num_digits)) : 1;
            return parseFloat((number + num3 / 2).toFixed(num_digits));

        case -1:
            let num2 = Math.floor(number * Math.pow(10, num_digits))
            return new Decimal(num2 / Math.pow(10, num_digits))
    }


};

export default RoundAmt;