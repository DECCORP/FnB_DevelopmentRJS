import Decimal from "decimal.js";
const CQMRound = async ({ number, place = 0, type = 0 }) => {
  let pplace = new Decimal(place);
  let pnumber = new Decimal(number);
  let r = 10 ** (pplace + 1)
  let dr = Math.trunc(r * pnumber)
  switch (parseInt(type)) {
    case 0:
      if (dr < 0)
        dr -= 5
      else
        dr += 5
      break;
    case 1:
      if (dr < 0)
        dr -= 9
      else
        dr += 9
      break;
    default:
      break;
  }
  dr = Math.trunc(dr / 10) * 10
  dr = dr / r
  return dr;
};

export default CQMRound;