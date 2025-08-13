import AccessData from "../../../AccessData/AccessData";
 const GetLCY = async ({idsql, pwsql}) => {
  let Code = ""
  let q = `select Code from [Currency] where [LCY Currency]= 1`
  let h = await AccessData.GetDataTable(idsql, pwsql, q);
  if (h.value[0].length > 0) {
    Code = h.value[0][0].Code
  }
  return Code;
}

export default GetLCY;