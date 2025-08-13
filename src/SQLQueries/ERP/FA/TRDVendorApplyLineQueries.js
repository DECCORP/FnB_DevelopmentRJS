export let strDocumentNoApply = (vendorNo) => {
    let sql;
    sql= `select [No_] [Code], [Posting Description] [Description] from [Purchase Invoice Header] where [Pay-to Vendor No_]='${vendorNo}'`;
    return sql
}