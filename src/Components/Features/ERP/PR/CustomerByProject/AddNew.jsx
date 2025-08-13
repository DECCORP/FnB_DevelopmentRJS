import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Checkbox, Label, Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
import { FaPlus } from 'react-icons/fa';
import RowInput from '../../../../Views/RowInput/RowInput';
import { InputContainer } from '../../../../Container';

function AddNew({
    listDef,
    GetListDef,
    PageF,
    parentRow
}) {
    const { id, pw,UserID } = useLocation().state.params.tb[0];
    const { setLoading, setNotic } = useAppContext();
    //const now = moment(new Date()).format('yyyy-MM-DD');
    const [cNo, setcNo] = useState('');
    const [cName, setcName] = useState('');
    const [cBilltoCustomerNo, setcBilltoCustomerNo] = useState('');
    const [cJoin, setcJoin] = useState(0);
    const [cAccountType, setcAccountType] = useState(0);


    const handleClear = async () => {
        setcNo(AccessData.IsDBNULL(parentRow.No, ''));
        setcName(AccessData.IsDBNULL(parentRow.Name, ''));
        setcBilltoCustomerNo('');
        setcJoin(0);
        setcAccountType(0);
    };
    

    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 1) {
           setcBilltoCustomerNo(AccessData.IsDBNULL(value, ""));
        }
        else if (type === 2) {
            if(value===1){
                setcJoin(0);
            }else{
                setcJoin(1);
            }
        }
        else if (type === 3) {
            setcAccountType(value);
        }
    }


    const handleSubmit = async () => {
        setLoading(true);
        //validate               
        let check = 0;
        let error = '';
        if(parentRow?.No.length < 1 || parentRow.No===""){
            check = 1;
            error += 'Bạn chưa chọn hồ sơ thầu cần thêm khách hàng!!!\r\n';
        }  
        if(cBilltoCustomerNo.length < 1 || cBilltoCustomerNo === '') {
            error +="Chưa chọn khách hàng cần thêm vào!!!\r\n";
            check =1;
        }else{
            if(listDef){
                for (let i = 0; i < listDef.length; i++) {
                    if (listDef[i].cBilltoCustomerNo === cBilltoCustomerNo) {
                        error += "Khách hàng " + cBilltoCustomerNo + " đã tồn tại, không thể thêm tiếp!!!\r\n";
                        check = 1;
                        break;
                    }
                }
            }
        } 
        if (check > 0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            let strcolineI = "[No_],[Name],[Bill-to Customer No_],[Join],[Account Type],[Login ID],[Status]";
            let I = ([]);
            I = await AccessData.GetListColumnTableDatabase(id, pw, "Customer By Project", strcolineI);
            let sql = I.value[0];
            sql = sql.replaceAll('_0No_0_', AccessData.IsDBNULL(cNo, ''));
            sql = sql.replaceAll('_0Name0_', AccessData.IsDBNULL(cName, ''));
            sql = sql.replaceAll('_0Bill-to Customer No_0_', AccessData.IsDBNULL(cBilltoCustomerNo, ''));
            sql = sql.replaceAll('_0Join0_', parseInt(AccessData.IsDBNULL(cJoin, 0)));
            sql = sql.replaceAll('_0Account Type0_', parseInt(AccessData.IsDBNULL(cAccountType, 0)));
            sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(UserID, ''));
            sql = sql.replaceAll("_0Status0_", parentRow.Status);
            sql = sql + ";";
            if (parseInt(cJoin) === 1) {
                let strSQL = `SELECT TOP 1 a.[RowID] [RowID],a.[Item No_] [ItemNo],a.[Project No_] [ProjectNo]
                        FROM [Item By Project] a
                        WHERE a.[Project No_] = N'${AccessData.IsDBNULL(parentRow.No, "")}';`;
                let h = await AccessData.GetDataTable(id, pw, strSQL);
                if (h) {
                    let list = h.value[0];
                    if (list?.length > 0) {
                        let sql2 = `INSERT INTO [Customer Item By Project]([Item No_],[Project No_],[Vendor No_],[Description],[Document No_],[QAQC Document],[VISA],[Unit Price],[Total Amount],[Quantity],[Fail Reason],[Compatitor No_],[Expiration Date],[Certicate No_],[Issued By],[Issue Date],[HDSD],[Packaging No_],[Item Origin],[Other],[Certificate Type],[GMP],[GDP],[GLP],[GSP],[GPP],[cGMP],[GMP Date],[GSP Date],[GLP Date],[GDP Date],[GPP Date],[cGMP Date],[Estimated Quantity],[Remaining Quantity],[Purchased Quantity],[Unit of Measure Code],[Unit Cost],[Profit %],[Sales Currency Code],[Purchase Currency Code],[Currentcy Factor],[Location Code],[Customer No_],[Winning Bid Price],[Quota],[Export Quality],[Addad Quantity],[VISA Date],[VISA Expiration Date],[Responsibility Center],[Source Code],[Currency Factor],[Item Type],[Line No_],[Document Type],[Declaration Price],[List Price],[Lot No_],[Production Date],[Item Group 5],[Item Group 10],[Item Group 11],[Item Group 12],[Item Group 13],[Item Group 14],[Life Item],[Total Amount of Transfers],[Additional %],[Received Quantity],[Transfer Quantity],[Transfer Customer],[Bid],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Amount],[Amount Including VAT],[Qty_ per Unit of Measure],[VAT],[Status])
                                    SELECT [Item No_],[Project No_],[Vendor No_],[Description],[Document No_],[QAQC Document],[VISA],[Unit Price], 0 [Total Amount], 0 [Quantity],[Fail Reason],[Compatitor No_],[Expiration Date],[Certicate No_],[Issued By],[Issue Date],[HDSD],[Packaging No_],[Item Origin],[Other],[Certificate Type],[GMP],[GDP],[GLP],[GSP],[GPP],[cGMP],[GMP Date],[GSP Date],[GLP Date],[GDP Date],[GPP Date],[cGMP Date], 0 [Estimated Quantity], 0 [Remaining Quantity], 0 [Purchased Quantity],[Unit of Measure Code],[Unit Cost], 0 [Profit %],[Sales Currency Code],[Purchase Currency Code],[Currentcy Factor],[Location Code], N'" + cBilltoCustomerNo + "' [Customer No_],[Winning Bid Price], 0 [Quota], 0 [Export Quality], 0 [Addad Quantity],[VISA Date],[VISA Expiration Date],[Responsibility Center],[Source Code],[Currency Factor],[Item Type],[Line No_],[Document Type],[Declaration Price],[List Price],[Lot No_],[Production Date],[Item Group 5],[Item Group 10],[Item Group 11],[Item Group 12],[Item Group 13],[Item Group 14],[Life Item], 0 [Total Amount of Transfers],[Additional %], 0 [Received Quantity], 0 [Transfer Quantity], 0 [Transfer Customer], 1 [Bid],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group], 0 [VAT Amount], 0 [Amount Including VAT],[Qty_ per Unit of Measure],[VAT],${parentRow.Status}
                                    FROM [Item By Project] WHERE [Project No_]=N'${parentRow.No}';`;
                        sql += sql2;
                    }
                }
            }
            let pC = await AccessData.SetDatabase(id, pw, sql);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF,parentRow.No);                
                handleClear();
                setLoading(false);
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()} ${sql}`,
                });
                setLoading(false);
            }
        }
    };
    const [listCustomerAT, setListCustomerAT] = useState([]);
    const [listCustomer, setListCustomer] = useState([]);
    const GetListCustomer = async () => {
        setLoading(true);
        let strSQL = ` SELECT r.[RowID],r.[No_] [Code],r.[Name],r.[Address] [Address],r.[Phone No_] [PhoneNo],r.[Search Name] [SearchName],r.[Base On] [BaseOn],r.[Caution],
                    r.[Reminder Terms Code] [ReminderTermsCode],r.[Customer Price Group] [CustomerPriceGroup],r.[Location Code] [LocationCode],r.[VAT Bus_ Posting Group] [VATBusPostingGroup],r.[Budgeted Amount] [BudgetedAmount],
                    r.[Currency Code] [CurrencyCode], r.[Customer Template Code] [CustomerTemplateCode],r.[Customer Posting Group] [CustomerPostingGroup],r.[Payment Terms Code] [PaymentTermsCode],r.[Payment Method Code] [PaymentMethodCode] 
                    FROM [Customer] r 
                    WHERE 1=1 AND r.[Blocked] = 0;`;
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (h) {
            let list = h.value[0];
            if (list.length > 0) {
                const ListData = list.map((item) => ({
                    label: item.Code + " " + item.Name + " " + item.PhoneNo,
                    value: item.Code
                }));
                setListCustomer(ListData);
            }
        }
        setLoading(false);
    }
    const GetListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
            FROM [DataIntLookup] d 
            WHERE d.[YourReference] = N'PRJ' AND d.[Type]=2
            ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = await AccessData.GetDataTable(id,pw,strSQL);      
        if(h){
            let list = h.value[0];
            const ListData = list.map((item) => ({
                label: item.Description,
                value: parseInt(item.Code)
            }));
            setListCustomerAT(ListData);   
        }        
    }
    const LoadData = async () => {
        await GetListCustomer();
        await GetListDataInt();
        await handleClear();                 
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm khách hàng dự án" />}
                    opens="add-sales-order-header-001"
                ></Modal.Open>
                <Modal.Body
                    name="add-sales-order-header-001"
                    title="Thêm khách hàng dự án"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cBilltoCustomerNo} List={listCustomer} type={0} params={{
                                readOnly: false, allowClear: false, type: 1, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Khách hàng', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <InputContainer type="RowInput">
                                <div className="w-1/4 pt-2">
                                    <Label name="Áp thầu" required={false} />
                                </div>
                                <div className="w-3/4 px-1 max-[450px]:w-full">                                
                                    <div className="w-full py-1 border-[#d6d6d6] border rounded-md">
                                        <Checkbox
                                            value={cJoin}
                                            onChange={() => { HandlerRowInputChange(cJoin, 2, null); }}
                                        />
                                    </div>
                                </div>
                            </InputContainer>
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cAccountType} List={listCustomerAT} type={0} params={{
                                readOnly: false, allowClear: false, type: 3, kind: 'select', mode: '', showSearch: true,
                                title: 'Loại', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>

                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default AddNew;
