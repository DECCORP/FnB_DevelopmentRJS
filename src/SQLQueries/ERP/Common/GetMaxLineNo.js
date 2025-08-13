




import AccessData from "../../../AccessData/AccessData";


// Private Shared Function GetMaxLineNo(ByVal dt As DataTable) As Integer
// Dim Max As Integer = 0
// For Each r As DataRow In dt.Rows
//     If Max < r("Line No_") Then Max = r("Line No_")
// Next
// Return Max
// End Function

// Private Shared Function GetMaxLineNo(ByVal tablename As String, ByVal docno As String) As Integer
// Dim Max As Integer = 0
// Dim Q As Query = Query.From(tablename).Transaction(True)
// Q.WhereAs("Document No_") = docno
// Max = GetMaxLineNo(Q.ToTable)
// Return Max
// End Function
async function GetMaxLineNo({tablename, docNo, idsql, pwsql }) {
    let max = 0;
    let sql = `select [Line No_] from [${tablename}] where [Document No_] = '${docNo}'`
    let data = await AccessData.GetDataBySQL(idsql, pwsql, sql)
    if(data.length>0){
        for(let i = 0; i < data.length; i++){
            let lineNo = parseInt(data[i]["Line No_"]);
            max = Math.max(max, lineNo);
        }
    }
    return max;
}
export default GetMaxLineNo;