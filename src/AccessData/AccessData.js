import { Component } from 'react';
import md5 from "md5";
import axios from 'axios';
import { isNull, round } from 'lodash';
import moment from 'moment';
//import * as Location from 'expo-location';
//import * as SQLite from 'expo-sqlite';
//Câu SQL không thể so sánh giá trị < mà phải đảo chuỗi so sánh >
const ANumber = new Array(" không ", " một ", " hai ", " ba ", " bốn ", " năm ", " sáu ", " bảy ", " tám ", " chín ");
const Cur = new Array("", " nghìn ", " triệu ", " tỷ ", " nghìn ", " triệu ");
const profilenameWB = "DERPDEC";
class AccessData extends Component {
    constructor(props) {
        super(props);
        this.state = {
            showBoxConfirm: false,
            flag: 0,
            resultUpdate: false,
        };
    }
    static CompanyName = (type=0) => {
        let r = `CÔNG TY CỔ PHẦN KỸ THUẬT DEC`;
        if(type===1){
            r = `CÔNG TY TNHH CÔNG NGHỆ AVATAR VIỆT NAM`;
        }
        return r;
    }
    static CompanyAddress = (type=0) => {
        let r = `Số 1/82 Lữ Gia, Phường Phú Thọ, TP.Hồ Chí Minh`;
        if(type===1){
            r = `LA3-T407, Tầng 4, Khối 4 (LA3), Tòa nhà La Astoria 3, Số 383 Nguyễn Duy Trinh, P. Bình Trưng, TP. Hồ Chí Minh`;
        }
        return r;
    }
    static CompanyTel = (type=0) => {
        let r = `(+84).28 38115568`;
        if(type===1){
            r = `(+84).886 666799`;
        }
        return r;
    }
    static CompanyFax = (type=0) => {
        let r = `(+84).28 38115567`;
        if(type===1){
            r = ``;
        }
        return r;
    }
    static CompanyEmailHeader = (type=0) => {
        let r = `info@dec.vn`;
        if(type===1){
            r = `info@avatar.com.vn`;
        }
        return r;
    }
    static CompanyWebsiteHeader = (type=0) => {
        let r = `https://dec.vn/`;
        if(type===1){
            r = `https://avatar.com.vn/`;
        }
        return r;
    }
    componentDidMount() {
        this.setState({
            showBoxConfirm: false,
        });
    }
    
    static getURLAPI = () => {
        //  return `http://192.168.2.103:9001/WebServiceDERP.asmx?`;//Main DEC
        // return `http://192.168.2.103:8011/WebServiceDERP.asmx?`;//Test
        return `http://192.168.2.191:8099/WebServiceDERP.asmx?`;//localhost
    }    
    // static urlcheck= `http://192.168.2.103:2201/`; //9      
    //static urlcheck= `http://192.168.2.103:8012/`; //test
    static urlcheck= `http://localhost:3000/`;
    static LinkReports= `http://192.168.2.129:8088/`;
    static TableHO= `h-[calc(100vh-170px)]`;    
    static TableFilterReport= `h-[calc(100vh-140px)]`;
    static ListWColumn = {
        col3: 'min-w-[3%] max-w-[3%] w-[3%]',
        col5: 'min-w-[5%] max-w-[5%] w-[5%]',
        col8: 'min-w-[8%] max-w-[8%] w-[8%]',
        col10: 'min-w-[10%] max-w-[10%] w-[10%]',
        col11: 'min-w-[11%] max-w-[11%] w-[11%]',
        col15: 'min-w-[15%] max-w-[15%] w-[15%]',
        col30: 'min-w-[30%] max-w-[30%] w-[30%]',
        col32: 'min-w-[32%] max-w-[32%] w-[32%]',
        col20: 'min-w-[20%] max-w-[20%] w-[20%]',
        col24: 'min-w-[24%] max-w-[24%] w-[24%]',
        col40: 'min-w-[40%] max-w-[40%] w-[40%]',
        col43: 'min-w-[43%] max-w-[43%] w-[43%]',
        col50: 'min-w-[50%] max-w-[50%] w-[50%]',
        col54: 'min-w-[54%] max-w-[54%] w-[54%]',
        col60: 'min-w-[60%] max-w-[60%] w-[60%]',
    };
    static SCROLLBAR_WIDTH = 'pr-[15px]'; //Microsoft Edge; //Scroll to thì 8px

    static ListYear = [{ value: 2020, label: "2020" }, { value: 2021, label: "2021" },{ value: 2022, label: "2022" }, { value: 2023, label: "2023" }, { value: 2024, label: "2024" }, { value: 2025, label: "2025" },
    { value: 2026, label: "2026" }, { value: 2027, label: "2027" }, { value: 2028, label: "2028" }, { value: 2029, label: "2029" }, { value: 2030, label: "2030" }, { value: 2031, label: "2032" },
    { value: 2033, label: "2033" }, { value: 2034, label: "2034" }, { value: 2035, label: "2035" }, { value: 2036, label: "2036" }, { value: 2037, label: "2037" }, { value: 2038, label: "2038" },
    { value: 2039, label: "2039" }, { value: 2040, label: "2040" }, { value: 2041, label: "2041" }, { value: 2042, label: "2042" }, { value: 2043, label: "2043" }, { value: 2044, label: "2044" },
    { value: 2045, label: "2045" }, { value: 2046, label: "2046" }, { value: 2047, label: "2047" }, { value: 2048, label: "2048" }, { value: 2049, label: "2049" }, { value: 2050, label: "2050" }];
    static ListMonth = [{ value: 1,label: "1" }, { value: 2,label: "2" }, { value: 3,label: "3" }, { value: 4,label: "4"  }, { value: 5,label: "5"  },
    { value: 6,label: "6"}, { value: 7,label: "7"}, { value: 8,label: "8"  }, { value: 9,label: "9"  }, { value: 10,label: "10"  }, { value: 11,label: "11"  }, { value: 12,label: "12"  }];
    static ListDate = [{ value: "mo",label: "Monday" }, { value: "tu",label: "Tuesday" }, { value: "we",label: "Wednesday" }, { value: "th",label: "Thursday"  }, { value: "fr",label: "Friday"  },
    { value: "sa",label: "Saturday"}, { value: "su",label: "Sunday"}];


    static getProfilenameWB = () => {
        return profilenameWB;
    }
    static GetxlmssetDatatable = (id, pw, strSQL) => {
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<SetDataTable xmlns='http://tempuri.org/'>";
        xmls += "<id>" + id + "</id>";
        xmls += "<pw>" + pw + "</pw>";
        xmls += "<sql>";
        xmls += strSQL;
        xmls += "</sql>";
        xmls += "</SetDataTable>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        return xmls;
    }
    static GetxlmsgetDatatable = (id, pw, strSQL) => {
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GetDataTable xmlns='http://tempuri.org/'>";
        xmls += "<id>" + id + "</id>";
        xmls += "<pw>" + pw + "</pw>";
        xmls += "<sql>" + strSQL + "</sql>";
        xmls += "<opt>0</opt>";
        xmls += "</GetDataTable>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        return xmls;
    }
    // static FormatCurrency = (Num, toFixed, CharOdd) => {
    //     if (CharOdd === "") {
    //         CharOdd = ",";
    //     }
    //     Number.prototype.format = function (n, x) {
    //         var re = '\\d(?=(\\d{' + (x || 3) + '})+' + (n > 0 ? '\\.' : '$') + ')';
    //         return this.toFixed(Math.max(0, ~~n)).replace(new RegExp(re, 'g'), '$&,');
    //     };
    //     let end = this.IsDBNULL(Num, 0);
    //     return end.format(toFixed, 3);
    // }

    static FormatCurrency = (Amount, ToFixed, Culture) => {
        let result = "";
        let cf = ",";
        let cf2 = ".";
        if (Culture && Culture.toLowerCase() === "vn") {
            cf = ".";
            cf2 = ",";
        }
        let isNegative = Number(Amount) < 0;
        Amount = Math.abs(Number(Amount)).toFixed(ToFixed);
        Amount = Number(Amount).toFixed(ToFixed);
        let strAmount = "";
        if (ToFixed === 0) {
            strAmount = ""+Amount + ".0";
        }
        else {
            strAmount = ""+Amount;
        }
        strAmount = strAmount.replaceAll('.', '|').replaceAll(',', '|');
        let Aa = strAmount.split('|');
        let arr = Aa[0].split('');
        let e = 0;
        for (let i = arr.length - 1; i > -1; i--) {
            if (e % 3 === 0 && e !== 0) {
                result = arr[i] + cf + result;
            }
            else {
                result = arr[i] + result;
            }
            e += 1;
        }
        if (ToFixed > 0) {
            if(Aa.length===2){
                let arr2 = Aa[1].split('');
                for (let i = 0; i < ToFixed; i++) {
                    if (i === 0) {
                        result += cf2;
                    }
                    if(i<arr2.length){
                        result += arr2[i];
                    }
                }
            }else{
                for (let i = 0; i < ToFixed; i++) {
                    if (i === 0) {
                        result += cf2;
                    }
                    result += "0";
                }
            }
        }
        if (isNegative) {
            result = '-' + result;
        }
        return result;
    }

    static FormatStringMD5 = (text) => {
        let retext = "";
        if (text.length > 0) {
            retext = md5(text);
        }
        return retext.toString().toUpperCase();
    }
    static IsDBNULL = (val1, val2) => {
        if (val1 === "" || val1 === undefined || val1 === 'undefined' || val1 === null || isNull(val1) === true || val1 === "NULL" || val1=== "Null" || val1 === "null" || val1 === "NaN") {
            return val2;
        } else {
            return val1;
        }
    }
    static Reading3Number = (tnumber) => {
        var hundred;
        var ty;
        var min;
        var result = "";
        hundred = parseInt(tnumber / 100);
        ty = parseInt((tnumber % 100) / 10);
        min = tnumber % 10;
        if (hundred === 0 && ty === 0 && min === 0) return "";
        if (hundred != 0) {
            result += ANumber[hundred] + " trăm ";
            if ((ty === 0) && (min != 0)) result += " lẻ ";
        }
        if ((ty != 0) && (ty != 1)) {
            result += ANumber[ty] + " mươi";
            if ((ty === 0) && (min != 0)) result = result + " lẻ ";
        }
        if (ty === 1) result += " mười ";
        switch (min) {
            case 1:
                if ((ty != 0) && (ty != 1)) {
                    result += " mốt ";
                }
                else {
                    result += ANumber[min];
                }
                break;
            case 5:
                if (ty === 0) {
                    result += ANumber[min];
                }
                else {
                    result += " lăm ";
                }
                break;
            default:
                if (min != 0) {
                    result += ANumber[min];
                }
                break;
        }
        return result;
    }
    static ReadingCurrency = (CurNumber) => {
        var lan = 0;
        var i = 0;
        var num = 0;
        var result = "";
        var tmp = "";
        var posi = new Array();
        if (CurNumber < 0) return "Không đồng./";
        if (CurNumber === 0) return "Không đồng./";
        if (CurNumber > 0) {
            num = CurNumber;
        }
        else {
            num = -CurNumber;
        }
        if (CurNumber > 8999999999999999) {
            //CurNumber = 0;
            return "Số quá lớn!";
        }
        posi[5] = Math.floor(num / 1000000000000000);
        if (isNaN(posi[5]))
            posi[5] = "0";
        num = num - parseFloat(posi[5].toString()) * 1000000000000000;
        posi[4] = Math.floor(num / 1000000000000);
        if (isNaN(posi[4]))
            posi[4] = "0";
        num = num - parseFloat(posi[4].toString()) * 1000000000000;
        posi[3] = Math.floor(num / 1000000000);
        if (isNaN(posi[3]))
            posi[3] = "0";
        num = num - parseFloat(posi[3].toString()) * 1000000000;
        posi[2] = parseInt(num / 1000000);
        if (isNaN(posi[2]))
            posi[2] = "0";
        posi[1] = parseInt((num % 1000000) / 1000);
        if (isNaN(posi[1]))
            posi[1] = "0";
        posi[0] = parseInt(num % 1000);
        if (isNaN(posi[0]))
            posi[0] = "0";
        if (posi[5] > 0) {
            lan = 5;
        }
        else if (posi[4] > 0) {
            lan = 4;
        }
        else if (posi[3] > 0) {
            lan = 3;
        }
        else if (posi[2] > 0) {
            lan = 2;
        }
        else if (posi[1] > 0) {
            lan = 1;
        }
        else {
            lan = 0;
        }
        for (i = lan; i >= 0; i--) {
            tmp = this.Reading3Number(posi[i]);
            result += tmp;
            if (posi[i] > 0) result += Cur[i];
            if ((i > 0) && (tmp.length > 0)) result += '';//&& (!string.IsNullOrEmpty(tmp))
        }
        // if (result.substring(result.length - 1) === '') {
        //     result = result.substring(0, result.length - 1);
        // }
        let newString = result.replaceAll(/\s+/g, ' ');
        result = newString.substring(1, 2).toUpperCase() + newString.substring(2) + "đồng./";
        return result;
    }
    static SetDatabase = async (id, pw, strSQL) => {
        let result = ({ value: [] });
        let char = "";
        char = "&";
        strSQL = strSQL.replaceAll(char, '');
        let xmls = this.GetxlmssetDatatable(id, pw, strSQL);
        //console.log(strSQL);
        let URL = this.getURLAPI();
        await axios.post(URL + 'SetDataTable',
            xmls,
            {
                headers:
                    { 'Content-Type': 'text/xml; charset=utf-8' }
            })
            .then((response) => {
                var str = response.data;
                var nStart = str.indexOf('<SetDataTableResult>"T"</SetDataTableResult>');
                if (nStart > 0) {
                    result.value.push(["success"]);
                } else {
                    let er = "\n\r1. Error set data to database.";
                    if(str.indexOf('String or binary data would be truncated') > 0){
                        er += "\n\rDữ liệu nhập vượt quá ký tự cho phép.";
                    }
                    if(str.indexOf('PRIMARY KEY') > 0){
                        er += "\n\rDữ liệu nhập bị trùng, đã có trong dữ liệu.\n\r";
                    }
                    //er += str;
                    result.value.push([er]);
                    console.log(er +str +"\r\n"+strSQL);
                }
            })
            .catch(function (error) {
                result.value.push(["2. Error set data to database."]);
                console.log("2. Error set data to database.\n\r" + error);
            })
            .then(function () {
            }
            );
        return result;
    }
    static GetDataTable = async (id, pw, strSQL) => {
        let result = ({ value: [] });
        let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
        await axios.post(this.getURLAPI() + 'getDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' },timeout: 120000,
            }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            result.value.push(tb);
        }).catch(function (error) { console.log(error+"\r\n"+strSQL); }).then(function () { }
        );
        return result;
    }
    static GetListColumnTableDatabase = async (id, pw, tablename, ColInsert) => {
        let result = ({ value: [] });
        let strSQL = `SELECT [COLUMN_NAME],[DATA_TYPE],[IS_NULLABLE],COLUMNPROPERTY(object_id(TABLE_SCHEMA+'.'+TABLE_NAME), COLUMN_NAME, 'IsIdentity') as [IsIdentity] 
            FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = N'${tablename}' ORDER BY [COLUMN_NAME];`;
        let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
        await axios.post(this.getURLAPI() + 'getDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            let RowColIn = "";
            let RowValIn = "";
            let vlc = ColInsert.toString().toLowerCase();
            for (let j = 0; j < tb.length; j++) {
                let newData = tb[j];
                let dt = newData.DATA_TYPE.toString().toLowerCase();
                let cn = newData.COLUMN_NAME.toString();
                let cn2 = "[" + cn.toLowerCase() + "]";
                let ID = newData.IsIdentity;
                if (ID === 0) {
                    if (RowColIn === "") { RowColIn = "[" + cn + "]"; } else { RowColIn += ",[" + cn + "]"; }
                    let svri = "";
                    if (dt === "bit") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "bigint") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "date") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(date,'_0" + cn + "0_')"; } }
                    else if (dt === "datetime") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(datetime,'_0" + cn + "0_')"; } }
                    else if (dt === "time") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(time,'_0" + cn + "0_')"; } }
                    else if (dt === "decimal") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "float") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "image") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else if (dt === "int") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "numeric") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "nvarchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'_0" + cn + "0_'"; } }
                    else if (dt === "nchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'_0" + cn + "0_'"; } }
                    else if (dt === "ntext") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'_0" + cn + "0_'"; } }
                    else if (dt === "smallint") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "text") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else if (dt === "varchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else if (dt === "char") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else { return console.log("Error, Unknow\r\nData type " + dt + " column " + cn, 1, 0); }
                    if (RowValIn === "") {
                        RowValIn = svri;
                    } else {
                        RowValIn += "," + svri;
                    }
                }
            }
            result.value.push("INSERT INTO [" + tablename + "](" + RowColIn + ") VALUES(" + RowValIn + ")");
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetListColumnTableDatabaseUpdate = async (id, pw, tablename, ColUpdate) => {
        
        let result = ({ value: [] });
        let strSQL = `SELECT [COLUMN_NAME],[DATA_TYPE],[IS_NULLABLE],COLUMNPROPERTY(object_id(TABLE_SCHEMA+'.'+TABLE_NAME), COLUMN_NAME, 'IsIdentity') as [IsIdentity]
        FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = N'${tablename}' ORDER BY [COLUMN_NAME];`;
        let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
        await axios.post(this.getURLAPI() + 'getDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            let RowValIn = "";
            let vlc = ColUpdate.toString().toLowerCase();
            for (let j = 0; j < tb.length; j++) {
                let newData = tb[j];
                let dt = newData.DATA_TYPE.toString().toLowerCase();
                let cn = newData.COLUMN_NAME.toString();
                let cn2 = "[" + cn.toLowerCase() + "]";
                let ID = newData.IsIdentity;
                if (ID === 0) {
                    let RowColIn = "[" + cn + "]=";
                    let svri = "";
                    if (dt === "bit") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "bigint") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "date") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(date,'_0" + cn + "0_')"; } }
                    else if (dt === "datetime") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(datetime,'_0" + cn + "0_')"; } }
                    else if (dt === "time") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(time,'_0" + cn + "0_')"; } }
                    else if (dt === "decimal") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "float") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "image") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else if (dt === "int") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "numeric") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "nvarchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'_0" + cn + "0_'"; } }
                    else if (dt === "nchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'_0" + cn + "0_'"; } }
                    else if (dt === "ntext") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'_0" + cn + "0_'"; } }
                    else if (dt === "smallint") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = "_0" + cn + "0_"; } }
                    else if (dt === "text") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else if (dt === "varchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else if (dt === "char") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'_0" + cn + "0_'"; } }
                    else { return console.log("Error, Unknow\r\nData type " + dt + " column " + cn, 1, 0); }
                    if (vlc.indexOf(cn2) > -1) {
                        if (RowValIn === "") {
                            RowValIn += RowColIn + svri;
                        } else {
                            RowValIn += "," + RowColIn + svri;
                        }
                    }
                }
            }
            result.value.push("UPDATE [" + tablename + "] set " + RowValIn);
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetListColumnTableDatabaseDelete = async (id, pw, tablename, ColWhere) => {
        return "DELETE FROM [" + tablename + "] WHERE " + ColWhere + ";";
    }
    static GetListColumnTableDatabaseUpdateStatus = async (id, pw, tablename, ColUpdate, ColWhere) => {
        return "UPDATE [" + tablename + "] set " + ColUpdate + " WHERE " + ColWhere + ";";
    }
    static ReturnFileNameNotSpecialChar = (text) => {
        let result = text;
        let char = ".";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "'";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "*";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "\"";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "^";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "{";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "}";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "[";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "]";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "!";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "~";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "`";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "#";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "@";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "$";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "%";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "(";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = ")";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = ":";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = ";";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = ",";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "?";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = ">";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "<";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "-";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "_";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "+";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        char = "=";
        if (text.indexOf(char) > -1) { result = text.replace(`/${char}/g`, ""); }
        return result;
    }
    static CheckRange = (Logics, Column, val, opt) => {
        let t = "";
        let v = val;
        if (v !== "%") {
            if (opt === 0) {//string
                v = v.replaceAll("|", "\',N\'");
                t = Logics + " " + Column + " IN  (N'" + v + "')";
            } else if (opt === 1) {//number
                v = v.replaceAll("|", ",");
                t = Logics + " " + Column + " IN  (" + v + ")";
            }
        } else {
            if (opt === 0) {//string
                t = Logics + " " + Column + " LIKE  (N'%')";
            } else if (opt === 1) {//number
                t = Logics + " CONVERT(nvarchar(50)," + Column + " LIKE  (N'%'))";
            }
        }
        return t;
    }
    static CheckRangeArr = (Logics, Column, val, opt) => {
        let t = "";
        let v = val;
        if (v !== "%" && v.length > 0) {
            if (opt === 0) {//string
                let r = "";
                for (let i = 0; i < v.length; i++) {
                    if (v[i].toString().length > 0 && v[i].toString() !== "") {
                        if (r === "") {
                            r = "N\'" + v[i].toString() + "\'";
                        } else {
                            r += ",N\'" + v[i].toString() + "\'";
                        }

                    }
                }
                if (r !== "") {
                    t = Logics + " " + Column + " IN  (" + r + ")";
                } else {
                    t = "";
                }

            } else if (opt === 1) {//number
                let r = "";
                for (let i = 0; i < v.length; i++) {
                    if (v[i].toString().length > 0 && v[i].toString() !== "") {
                        if (r === "") {
                            r = v[i].toString();
                        } else {
                            r += "," + v[i].toString();
                        }
                    }
                }
                //v = v.replaceAll("|",",");
                if (r !== "") {
                    t = Logics + " " + Column + " IN  (" + r + ")";
                } else {
                    t = "";
                }

            }
        } else {
            if (opt === 0) {//string
                t = Logics + " " + Column + " LIKE  (N'%')";
            } else if (opt === 1) {//number
                t = Logics + " CONVERT(nvarchar(50)," + Column + " LIKE  (N'%'))";
            }
        }
        return t;
    }
    static CheckRangeLike = (Logics, Column, val, opt) => {
        let t = "";
        if (val?.length > 0) {
            let v = val.toString().replace(/,/g, "|").replace(/;/g, "|");
            if (v !== "%") {
                if (opt === 0) {//string
                    t = Logics + "(" + Column + " = N'" + v.replaceAll("|", "' OR " + Column + " = N'") + "')";
                } else if (opt === 1) {//Number
                    t = Logics + "(" + Column + "=" + v.replaceAll("|", " OR " + Column + "=") + ")";
                }
            }
        }else{
            if (opt === 0) {//string
                t = Logics + " " + Column + " = N'"+val+"' ";
            }
            else if (opt === 1) {//Number
                t = Logics + " " + Column + " = -99999";
            }
        }
        return t;
    }
    static isHidePwd = (val) => {
        let result = "";
        let v2 = this.IsDBNULL(val, "");
        if (v2 !== "") {
            result = "*********";
        }
        return result
    }
    static CreateLogin = async (FilesaveURL, fileName, type, oldContent) => {
        let result = ({ value: [] });
        let strR = "";
        let check = 0;
        if (FilesaveURL.length <= 0) {
            strR += "File save URL is empty?\n\r";
            check = check + 1;
        }
        if (fileName.length <= 0) {
            strR += "File name is empty?\n\r";
            check = check + 1;
        }
        if (oldContent.length <= 0) {
            strR += "Content is empty?\n\r";
            check = check + 1;
        }
        if (check > 0) {
            console.log(strR);
            result.value.push(444);
            return;
        }
        else {
            let xmls = "";
            xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
            xmls += "<soap:Body>";
            xmls += "<RequestFileCheckRunning xmlns='http://tempuri.org/'>";
            xmls += "<FilesaveURL>" + FilesaveURL + "</FilesaveURL>";
            xmls += "<fileName>" + fileName + "</fileName>";
            xmls += "<type>" + type + "</type>";
            xmls += "<oldContent>" + oldContent + "</oldContent>";
            xmls += "</RequestFileCheckRunning>";
            xmls += "</soap:Body>";
            xmls += "</soap:Envelope>";
            await axios.post(this.getURLAPI() + 'RequestFileCheckRunning',
                xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
            ).then((response) => {
                var str = response.data;
                var nStart = str.indexOf('[True]|');
                var nEnd = str.indexOf('"</RequestFileCheckRunningResult>');
                if (nStart > 0) {
                    var re = str.substring(nStart + 7, nEnd);
                    result.value.push(100);
                } else {
                    console.log("1. Error create Login.\n\r" + str);
                    result.value.push(444);
                }

            }).catch(function (error) { console.log(error); }).then(function () { }
            );
        }
        return result;
    }
    static CheckRunningDevices = async (FilesaveURL, fileName, type, oldContent) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<RequestFileCheckRunning xmlns='http://tempuri.org/'>";
        xmls += "<FilesaveURL>" + FilesaveURL + "</FilesaveURL>";
        xmls += "<fileName>" + fileName + "</fileName>";
        xmls += "<type>" + type + "</type>";
        xmls += "<oldContent>" + oldContent + "</oldContent>";
        xmls += "</RequestFileCheckRunning>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'RequestFileCheckRunning',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf('[True]|');
            if (nStart > 0) {
                var nEnd = str.indexOf('"</RequestFileCheckRunningResult>');
                var re = str.substring(nStart + 7, nEnd);
                //console.log(re)
                if (re.length <= 0) {
                    result.value.push(414);
                    console.log("1.Home Error check Login.\n\r" + str);
                } else {
                    if (re !== oldContent) {
                        result.value.push(424);
                        console.log("2.Home Error check Login.\n\r" + str);
                    }
                }
            } else {
                result.value.push(434);
                console.log("3.Home Error check Login.\n\r" + str);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static CheckRolesUser = (UserRoles, CodeMenu) => {
        const newData = UserRoles.filter((item) => {
            return item.Code === CodeMenu;
        });
        return newData;
    }
    static CheckValidString = (text) => {
        let result = true;
        // let char = ".";
        // if (text.indexOf(char) > -1) { result += char+" "; }
        let char = "'";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "*";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "\"";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "^";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "{";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "}";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "[";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "]";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "!";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "~";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "`";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "#";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "@";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "$";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "%";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "(";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = ")";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = ":";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = ";";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = ",";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "?";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = ">";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "<";
        if (text.indexOf(char) > -1) { result += char + " "; }
        // char = "-";
        // if (text.indexOf(char) > -1) { result += char+" "; }
        // char = "_";
        // if (text.indexOf(char) > -1) { result += char+" "; }
        char = "+";
        if (text.indexOf(char) > -1) { result += char + " "; }
        char = "=";
        if (text.indexOf(char) > -1) { result += char + " "; }
        return result;
    }
    static APICreateImageCodeToServer = async (id, pw, option, content, imagename, loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<?xml version='1.0' encoding='utf-8'?>";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<CreateImageCodeToServer xmlns='http://tempuri.org/'>";
        xmls += "<id>" + id + "</id>";
        xmls += "<pw>" + pw + "</pw>";
        xmls += "<Option>" + option + "</Option>";//0: Single 1:Multiple
        xmls += "<Content>" + content + "</Content>";
        xmls += "<ImageName>" + imagename + "</ImageName>";
        xmls += "<LoginID>" + loginid + "</LoginID>";
        xmls += "</CreateImageCodeToServer>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        let URL = this.getURLAPI();
        await axios.post(URL + 'CreateImageCodeToServer',
            xmls,
            {
                headers:
                    { 'Content-Type': 'text/xml; charset=utf-8' }
            })
            .then((response) => {
                var str = response.data;
                var nStart = str.indexOf('<CreateImageCodeToServerResult>"T"</CreateImageCodeToServerResult>');
                if (nStart > 0) {
                    result.value.push(["success"]);
                } else {
                    let er = "1. Error create image code to Server.\r\n";
                    result.value.push([er]);
                    console.log("1. Error create image code to Server.\n\r");
                }
            })
            .catch(function (error) {
                result.value.push(["2. Error create image code to Server."]);
                console.log("2. Error create image code to Server.\n\r" + error + "\n\r");
            })
            .then(function () {
            }
            );
        return result;

    }
    static GetxlmsIVTransactionPostingLotNoNotOrder = (id, pw, docno, loginid, TypeOrder) => {
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<IVTransactionPostingLotNoNotOrder xmlns='http://tempuri.org/'>";
        xmls += "<id>" + id + "</id>";
        xmls += "<pw>" + pw + "</pw>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<LoginID>" + loginid + "</LoginID>";
        xmls += "<TypeOrder>" + TypeOrder + "</TypeOrder>";
        xmls += "</IVTransactionPostingLotNoNotOrder>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        return xmls;
    }
    static GenerateOrderNo = async (idsql, pwsql, colNumSe, Opt) => {
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GetDocumentNo xmlns='http://tempuri.org/'>";
        xmls += "<id>" + idsql + "</id>";
        xmls += "<pw>" + pwsql + "</pw>";
        xmls += "<ColNumberSequence>" + colNumSe + "</ColNumberSequence>";
        xmls += "<Opt>" + Opt + "</Opt>";
        xmls += "</GetDocumentNo>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        let DocNo = "";
        await axios.post(this.getURLAPI() + 'GetDocumentNo',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf("SDN[");
            var nEnd = str.indexOf("]EDN");
            if (nStart > -1 && nEnd > -1) {
                DocNo = str.substring(nStart + 4, nEnd);
            }
            if (DocNo.length < 1 || DocNo === "") {
                console.log("Không thể tạo số chứng từ?\r\n" + str);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return DocNo;
    }
    static GenerateRowOrderNo = async (idsql, pwsql, colNumSe, Opt) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GetDocumentNoAndRowRecord xmlns='http://tempuri.org/'>";
        xmls += "<id>" + idsql + "</id>";
        xmls += "<pw>" + pwsql + "</pw>";
        xmls += "<ColNumberSequence>" + colNumSe + "</ColNumberSequence>";
        xmls += "<Opt>" + Opt + "</Opt>";
        xmls += "</GetDocumentNoAndRowRecord>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'GetDocumentNoAndRowRecord',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            result.value.push(tb);
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GenerateArrayDocumentNoAndRowRecord = async (idsql, pwsql, colNumSe, Opt,toNumber) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GetArrayDocumentNoAndRowRecord xmlns='http://tempuri.org/'>";
        xmls += "<id>" + idsql + "</id>";
        xmls += "<pw>" + pwsql + "</pw>";
        xmls += "<ColNumberSequence>" + colNumSe + "</ColNumberSequence>";
        xmls += "<Opt>" + Opt + "</Opt>";
         xmls += "<toNumber>"+toNumber+"</toNumber>";
        xmls += "</GetArrayDocumentNoAndRowRecord>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'GetArrayDocumentNoAndRowRecord',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            result.value.push(tb);
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetListCustomer = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL =` SELECT r.[RowID],r.[No_] No,r.[No_] [Code],r.[Name],r.[Address] [Address],r.[Phone No_] [PhoneNo],r.[Search Name] [SearchName],r.[Base On] [BaseOn],r.[Caution],
        r.[Reminder Terms Code] [ReminderTermsCode],r.[Customer Price Group] [CustomerPriceGroup],r.[Location Code] [LocationCode],r.[VAT Bus_ Posting Group] [VATBusPostingGroup],r.[Budgeted Amount] [BudgetedAmount],
         r.[Currency Code] [CurrencyCode], r.[Customer Template Code] [CustomerTemplateCode],r.[Customer Posting Group] [CustomerPostingGroup],r.[Payment Terms Code] [PaymentTermsCode],r.[Payment Method Code] [PaymentMethodCode] 
        FROM [Customer] r WITH (NOLOCK) 
        WHERE r.[Blocked] = 0 ${optw};`;
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    no: item.Code,
                    label: item.Code + " " + item.Name + " " + item.PhoneNo,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListVendor = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT c.[RowID],c.[No_] [No],d.[Description] [dVendorGroup],e.[Description] [ePaymentTemplate],c.[Name],c.[Search Name] [SearchName],c.[Name 2] [Name2],c.[Address],c.[Address 2] [Address2],c.[City], c.[Contact],c.[Phone No_] [PhoneNo],c.[Location Code] [LocationCode],c.[Credit Limit] [CreditLimit], 
        c.[Vendor Posting Group] [VendorPostingGroup],c.[Currency Code] [CurrencyCode],c.[Language Code] [LanguageCode],c.[Statistics Group] [StatisticsGroup], c.[Payment Terms Code] [PaymentTermsCode],c.[Birth Date] [BirthDate],c.[Source Code] [SourceCode],
        c.[Blocked],c.[Priority],c.[Payment Method Code] [PaymentMethodCode],isnull((SELECT TOP 1 b.[Relational Exch_ Rate Amount]
        FROM [Currency Exchange Rate] b WITH (NOLOCK) WHERE b.[Currency Code] = c.[Currency Code] AND GETDATE() >= CONVERT(DATE,b.[Starting Date]) ORDER BY b.[Starting Date] DESC),1) AS [Factor],c.[Pay-to Vendor No_] [PaytoVendorNo], 
        c.[Gen_ Bus_ Posting Group] [GenBusPostingGroup],c.[VAT Bus_ Posting Group] [VATBusPostingGroup],c.[VAT Registration No_] [VATRegistrationNo],c.[Post Code] [PostCode],c.[County],c.[E-Mail] [EMail],c.[Country Code] [CountryCode] 
        FROM [Vendor] c  LEFT JOIN [Vendor Group] d ON c.[Vendor Group]= d.[Code] LEFT JOIN [Payment Term] e on c.[Payment Terms Code]= e.[Code]
        WHERE c.[Blocked] = 0 ${optw} ORDER BY c.[No_]; `;
        
        //strSQL += " c.[Telex No_] [TelexNo],c.[Our Account No_] [OurAccountNo],c.[Territory Code] [TerritoryCode],c.[Budgeted Amount] [BudgetedAmount],c.[certificate of registration] [certificateofregistration], ";
        //strSQL += " c.[Fin_ Charge Terms Code] [Fin_ChargeTermsCode],c.[Purchaser Code] [PurchaserCode],c.[Shipment Method Code] [Shipment Method Code],c.[Shipping Agent Code] [ShippingAgentCode],c.[Invoice Disc_ Code] [InvoiceDiscCode], ";
        //strSQL += " c.[Last Date Modified] [LastDateModified],c.[Application Method] [ApplicationMethod],c.[Prices Including VAT] [PricesIncludingVAT],c.[Fax No_] [FaxNo],c.[Telex Answer Back] [TelexAnswerBack],c.[Home Page] [HomePage],c.[Totaling],c.[Tax Area Code] [TaxAreaCode],c.[Tax Liable] [TaxLiable], ";
        //strSQL += " c.[registration of expiration date] [registrationofexpirationdate],c.[Block Payment Tolerance] [BlockPaymentTolerance],c.[Vendor Template Code] [VendorTemplateCode],c.[Primary Contact No_] [PrimaryContactNo],c.[Lead Time Calculation] [LeadTimeCalculation],c.[Reverse Auction Participant] [ReverseAuctionParticipant],c.[Responsibility Center] [ResponsibilityCenter], ";
        //strSQL += " c.[Notification Process Code] [NotificationProcessCode],c.[Queue Priority] [QueuePriority],c.[Base Calendar Code] [BaseCalendarCode],c.[Account Type] [AccountType],c.[Rebate Code] [RebateCode], ";
        //strSQL += " c.[Pmt Discount Amount] [PmtDiscountAmount],c.[Picture],c.[Longitude],c.[Latitude],c.[MCP],c.[Days of Grace] [DaysofGrace],c.[Vendor Group] [VendorGroup],c.[Import License] [ImportLicense],c.[No_ 2] [No2],c.[Realized Date] [RealizedDate],c.[Disposal Date] [DisposalDate],c.[Login ID] [LoginID], ";
        //strSQL += " c.[Default Bank Account] [DefaultBankAccount],c.[User Control] [UserControl],c.[License No_] [LicenseNo],c.[License Date] [LicenseDate],c.[Exprire License Date] [ExprireLicenseDate], ";
        //strSQL += " c.[Business Reg_ Certificate] [BusinessRegCertificate],c.[BRC Date] [BRCDate],c.[Exprire BRC Date] [ExprireBRCDate],c.[Last User Modified] [LastUserModified],c.[Base On] [BaseOn],c.[Due Date Calculation] [DueDateCalculation], ";
        //strSQL += " c.[SO NGAY AN HAN] [SONGAYANHAN],[Vendor Group 2] [VendorGroup2],c.[Internal],c.[Type],c.[No_ 3] [No3],c.[No_ 4] [No4],c.[No_ 5] [No5],c.[No_ 6] [No6],c.[No_ 7] [No7],c.[Default Bank Name] [DefaultBankName],c.[Debit Limit (LCY)] [DebitLimit(LCY)],c.[Status],c.[CreateDate]";
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.No + " " + item.Name,
                    value: item.No,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListEmployee = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[RowID] RowID,a.[No_] No,a.[No_ 2] No2,a.[First Name] FirstName,a.[Middle Name] MiddleName,a.[Name] Name,a.[Initials] Initials,a.[Job Title] JobTitle,a.[Last Name] LastName,a.[Address] Address,a.[City] City,a.[Post Code] PostCode,a.[County] County,a.[Phone No_] PhoneNo,a.[Mobile Phone No_] MobilePhoneNo,a.[E-Mail] EMail,a.[Race] Race,a.[Birth Date] BirthDate,a.[Social Security No_] SocialSecurityNo,a.[Union Code] UnionCode,a.[Union Membership No_] UnionMembershipNo,a.[Sex] Sex,
            a.[Country Code] CountryCode,a.[Manager No_] ManagerNo,a.[Religion] Religion,a.[Work Shift] WorkShift,a.[Employment Date] EmploymentDate,a.[Status] Status,a.[Inactive Date] InactiveDate,a.[Cause of Inactivity Code] CauseofInactivityCode,a.[Termination Date] TerminationDate,a.[Cause of Termination Code] CauseofTerminationCode,a.[Totaling] Totaling,a.[Last Date Modified] LastDateModified,a.[Extension] Extension,a.[Pager] Pager,a.[Fax No_] FaxNo,a.[Company E-Mail] CompanyEMail,a.[Title] Title,
            a.[Salespers__Purch_ Code] SalespersPurchCode,a.[Marital status] Maritalstatus,a.[Department] Department,a.[Department 2] Department2,a.[Project] Project,a.[ID Card No_] IDCardNo,a.[Date of Issue] DateofIssue,a.[Place of Issue] PlaceofIssue,a.[Place of Birth] PlaceofBirth,a.[Working Place] WorkingPlace,a.[Education Level] EducationLevel,a.[Monthly Hours] MonthlyHours,a.[Category] Category,a.[Income tax Code] IncometaxCode,a.[Taxable Type] TaxableType,a.[Trade Union] TradeUnion,a.[Health Insurance No_] HealthInsuranceNo,a.[Social Insurance No_] SocialInsuranceNo,a.[Working Date] WorkingDate,a.[Blocked] Blocked,a.[Account Type] AccountType,a.[Standard Monthly Hours] StandardMonthlyHours,a.[Standard] Standard,a.[Last Month Raise Salary] LastMonthRaiseSalary,a.[Picture] Picture,a.[Longitude] Longitude,a.[Latitude] Latitude,a.[Title Date] TitleDate,a.[Native Of Place] NativeOfPlace,a.[Address 2] Address2,a.[Number of ATM] NumberofATM,a.[Search Name] SearchName,a.[Region Code] RegionCode,a.[Address_ 2] Address2,a.[Description] Description,a.[Injured Insurance No_] InjuredInsuranceNo,a.[Input Output Time Code] InputOutputTimeCode,a.[Kind Of Employee] KindOfEmployee,a.[MCP] MCP,a.[No_3] No3,a.[Shop Calendar] ShopCalendar,a.[Labor Code] LaborCode,a.[Login ID] LoginID,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter,a.[Team Code] TeamCode,a.[HealthID] HealthID,a.[BloodID] BloodID,a.[Home] Home,a.[Home1] Home1,a.[Home2] Home2,a.[MilitaryID] MilitaryID,a.[Qualification Code] QualificationCode,a.[Qualification Level] QualificationLevel,a.[Labor Contract] LaborContract,a.[Labor Contract Date] LaborContractDate,a.[Inactivity Date] InactivityDate,a.[Inactive Description] InactiveDescription,a.[Foreign Language] ForeignLanguage,a.[Political] Political,a.[Computer] Computer,a.[Other Qualifications] OtherQualifications,a.[Level Of Army_Police] LevelOfArmyPolice,a.[Wounded] Wounded,a.[Martyrs] Martyrs,a.[Union Day1] UnionDay1,a.[Union Day2] UnionDay2,a.[Cost Party] CostParty,a.[Cost Union] CostUnion,a.[Cost Social Ins_] CostSocialIns,a.[Cost Health Ins_] CostHealthIns,a.[Cost UnEmploy_ Ins_] CostUnEmployIns,a.[Politic] Politic,a.[Nation] Nation,a.[Hospital] Hospital,a.[Social Insurance Date] SocialInsuranceDate,a.[Height] Height,a.[Weight] Weight,a.[JobTitle] JobTitle,a.[Default Bank Account] DefaultBankAccount,a.[Default Bank Name] DefaultBankName,a.[Last User Modified] LastUserModified
            FROM Employee a
            WHERE a.[Blocked]=0 ${optw}
            ORDER BY a.[No_]`;
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.No + " " + item.Name,
                    value: item.No,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListGLAccount = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[RowID] RowID,a.[No_] No,a.[Name] Name,a.[Search Name] SearchName,a.[Account Type] AccountType,a.[Income_Balance] IncomeBalance,a.[Debit_Credit] DebitCredit,
            a.[No_ 2] No2,a.[Blocked] Blocked,a.[Direct Posting] DirectPosting,a.[Reconciliation Account] ReconciliationAccount,a.[New Page] NewPage,a.[No_ of Blank Lines] NoofBlankLines,
            a.[Indentation] Indentation,a.[Last Date Modified] LastDateModified,a.[Totaling] Totaling,a.[Consol_ Translation Method] ConsolTranslationMethod,
            a.[Consol_ Debit Acc_] ConsolDebitAcc,a.[Consol_ Credit Acc_] ConsolCreditAcc,a.[Automatic Ext_ Texts] AutomaticExtTexts,a.[Source Code] SourceCode,
            a.[Name in English] NameinEnglish,a.[Asset] Asset,a.[Profit] Profit,a.[Capital] Capital,a.[Off Account] OffAccount,a.[Name 2] Name2,a.[Invoice compulsory] Invoicecompulsory,a.[Status] Status 
            FROM  [G_L Account] a
            WHERE a.[Blocked]=0 ${optw}
            ORDER BY a.[No_]`;
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.No + " " + item.Name,
                    value: item.No,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListBankAccount = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[RowID] RowID,a.[No_] No,a.[Name] Name,a.[Search Name] SearchName,a.[Name 2] Name2,a.[Address] Address,a.[Address 2] Address2,a.[City] City,a.[Contact] Contact,
            a.[Phone No_] PhoneNo,a.[Telex No_] TelexNo,a.[Bank Account No_] BankAccountNo,a.[Transit No_] TransitNo,a.[Territory Code] TerritoryCode,a.[Chain Name] ChainName,
            a.[Min_ Balance] MinBalance,a.[Bank Acc_ Posting Group] BankAccPostingGroup,a.[Currency Code] CurrencyCode,a.[Language Code] LanguageCode,a.[Account Type] AccountType,
            a.[Totaling] Totaling,a.[Our Contact Code] OurContactCode,a.[Country Code] CountryCode,a.[Amount] Amount,a.[Blocked] Blocked,a.[Last Statement No_] LastStatementNo,
            a.[Last Date Modified] LastDateModified,a.[Fax No_] FaxNo,a.[Telex Answer Back] TelexAnswerBack,a.[Post Code] PostCode,a.[County] County,a.[Last Check No_] LastCheckNo,
            a.[Balance Last Statement] BalanceLastStatement,a.[Bank Branch No_] BankBranchNo,a.[E-Mail] EMail,a.[Home Page] HomePage,a.[No_ Series] NoSeries,a.[Check Report ID] CheckReportID,
            a.[IBAN] IBAN,a.[SWIFT Code] SWIFTCode,a.[Picture] Picture,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter,a.[VAT Registration No_] VATRegistrationNo,
            a.[Login ID] LoginID,a.[Deposit Rate] DepositRate,a.[Charge Rate] ChargeRate,a.[Todate] Todate,a.[Starting Date] StartingDate,a.[Ending Date] EndingDate
            FROM  [Bank Account] a
            WHERE a.[Blocked]=0 ${optw}
            ORDER BY a.[No_]`;
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.No + " " + item.Name + " " + item.SearchName,
                    value: item.No,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListUserSetup = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[User ID] UserID ,a.[Name] Name ,a.[Employee No_] EmployeeNo ,a.[Email] Email ,a.[Allow Posting From] AllowPostingFrom ,a.[Allow Posting To] AllowPostingTo ,a.[Register Time] RegisterTime ,a.[Module] Module ,a.[Feature] Feature ,a.[Source Code] SourceCode ,a.[Responsibility Center] ResponsibilityCenter ,a.[Location Code] LocationCode ,a.[Cell Phone] CellPhone ,a.[IMEI] IMEI ,a.[Active] Active ,a.[Interval] Interval ,a.[Status] Status ,a.[MasterTable1] MasterTable1 ,a.[MasterTable2]MasterTable2 ,a.[MasterTable3] MasterTable3 ,a.[MasterTable4] MasterTable4 ,a.[MasterTable5] MasterTable5 ,a.[MasterTable6] MasterTable6 ,a.[MasterTable7] MasterTable7 ,a.[MasterTable8] MasterTable8 ,a.[MasterTable9] MasterTable9,a.[GroupTable1] GroupTable1 ,a.[GroupTable2] GroupTable2 ,a.[GroupTable3] GroupTable3 ,a.[GroupTable4] GroupTable4 ,a.[GroupTable5] GroupTable5 ,a.[GroupTable6] GroupTable6 ,a.[GroupTable7] GroupTable7 ,a.[GroupTable8] GroupTable8,a.[GroupTable9] GroupTable9 ,a.[LocationCode] LocationCode ,a.[Location] Location ,a.[Responsibility Center Manager] ResponsibilityCenterManager ,a.[Source Code Manager] SourceCodeManager ,a.[Department Code] DepartmentCode ,a.[Allow FA Posting From] AllowFAPostingFrom ,a.[Allow FA Posting To] AllowFAPostingTo ,a.[Purchase Resp_ Ctr_ Filter] PurchaseRespCtrFilter ,a.[Sales Resp_ Ctr_ Filter] SalesRespCtrFilter ,a.[Service Resp_ Ctr_ Filter] ServiceRespCtrFilter ,a.[MasterTable10] MasterTable10 ,a.[GroupTable10] GroupTable10 ,a.[MasterTable11] MasterTable11 ,a.[GroupTable11] GroupTable11 ,a.[RowID] RowID ,a.[Area] Area ,a.[Adminstrator] Adminstrator ,a.[Last Date Modified] LastDateModified ,a.[Last User Modified]LastUserModified ,a.[OrganizationCode] OrganizationCode ,a.[OrganizationLevel] OrganizationLevel ,a.[QRCodeFile] QRCodeFile
        FROM [User Setup] a WHERE a.[Active] = 1 AND a.[Status] NOT IN (404,104) ${optw};`;
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.Name + " " + item.UserID + " " + item.EmployeeNo,
                    value: item.UserID,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListSourceCode = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT e.[Code],e.[Description] FROM [Source Code] e WHERE 1=1 ${optw} ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description + " " + item.Code,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListResponsibilityCenter = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT e.[Code],e.[Name],e.[Source Code] [SourceCode] FROM [Responsibility Center] e WHERE 1=1 ${optw} ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    sourcecode: item.SourceCode,
                    label: item.Name + " " + item.Code,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListLocation = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT r.[RowID],r.[Code],r.[Name],r.[Address] [Address],r.[Source Code] [SourceCode],r.[Responsibility Center] [ResponsibilityCenter]  FROM [Location] r 
        WHERE 1=1 ${optw} ORDER BY r.[Code];
        `;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    sourcecode: item.SourceCode,
                    respon: item.ResponsibilityCenter,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListWorkCenter = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[RowID] RowID,a.[No_] Code,a.[Name] Name,a.[Search Name] SearchName,a.[Employee No_] EmployeeNo,a.[Asset No_] AssetNo,a.[Address] Address,a.[Address 2] Address2,a.[City] City,a.[Post Code] PostCode,a.[Work Shop No_] WorkShopNo,a.[Direct Unit Cost] DirectUnitCost,a.[Indirect Cost %] IndirectCostPer,a.[Unit Cost] UnitCost,a.[Queue Time] QueueTime,a.[Queue Time Unit of Meas_ Code] QueueTimeUnitofMeasCode,a.[Last Date Modified] LastDateModified,a.[Capacity] Capacity,a.[Efficiency] Efficiency,a.[Maximum Efficiency] MaximumEfficiency,a.[Minimum Efficiency] MinimumEfficiency,a.[Blocked] Blocked,a.[Setup Time] SetupTime,a.[Setup Time Unit of Meas_ Code] SetupTimeUnitofMeasCode,a.[Wait Time] WaitTime,a.[Wait Time Unit of Meas_ Code] WaitTimeUnitofMeasCode,a.[Move Time] MoveTime,a.[Move Time Unit of Meas_ Code] MoveTimeUnitofMeasCode,a.[Fixed Scrap Quantity] FixedScrapQuantity,a.[Scrap %] ScrapPer,a.[Send-Ahead Quantity] SendAheadQuantity,a.[Flushing Method] FlushingMethod,a.[Minimum Process Time] MinimumProcessTime,a.[Maximum Process Time] MaximumProcessTime,a.[Concurrent Capacities] ConcurrentCapacities,a.[Overhead Rate] OverheadRate,a.[Work Center Posting Group] WorkCenterPostingGroup,a.[County] County,a.[Country Code] CountryCode,a.[No_ 2] No2,a.[Capacity Unit Of Measure Code] CapacityUnitOfMeasureCode,a.[Source Code] SourceCode,a.[Account Type] AccountType,a.[Totaling] Totaling,a.[Type] Type,a.[Work By] WorkBy,a.[Standard Task Code] StandardTaskCode,a.[Order] [Order],a.[Material Cost] MaterialCost,a.[Direct Salary Cost] DirectSalaryCost,a.[Indirect Salary Cost] IndirectSalaryCost,a.[Tool and Spare Part Cost] ToolandSparePartCost,a.[Asset Depreciation Cost] AssetDepreciationCost,a.[Overhead Cost] OverheadCost,a.[Other MFG Cost] OtherMFGCost,a.[Login ID] LoginID,a.[Maintenance Cost] MaintenanceCost,a.[Electric Cost] ElectricCost,a.[Steam Cost] SteamCost,a.[Item Group] ItemGroup,a.[Maximum Employee] MaximumEmployee,a.[Maximum Machine] MaximumMachine,a.[Person Quantity] PersonQuantity,a.[Qty Machine] QtyMachine,a.[Work Center Group Code] WorkCenterGroupCode 
        FROM [Work Center] a WHERE 1=1 ${optw} ORDER BY a.[No_];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name + " " + item.Code,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListItem = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[RowID],a.[No_] [No],a.[No_ 2] [No2],a.[Name],a.[Description],a.[Description 2] [Description2],a.[Account Type] [AccountType],a.[Search Name] 
                [SearchName],a.[Base Unit of Measure] [BaseUnitofMeasure],a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure, 
                a.[Inventory Posting Group] [InventoryPostingGroup],a.[Item Category Code] [ItemCategoryCode],a.[Product Group Code] [ProductGroupCode],a.[Sub Group Code] 
                [SubGroupCode],a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[Manufacturer Code] [ManufacturerCode],a.[Country of Origin Code] [CountryofOriginCode],a.[Source Code] [SourceCode], 
                a.[Unit Price] [UnitPrice],a.[Unit Cost] UnitCost,a.[Blocked],a.[Posting Date] [PostingDate],a.[Last Date Modified] [LastDateModified],a.[Login ID] [LoginID], 
                ISNULL(v.[VAT %],0) AS VATPer,iu.[Qty_ per Unit of Measure] SalesQtyper,au.[Qty_ per Unit of Measure] PurQtyper,a.[Vendor No_] VendorNo,a.[Visa Issued No_] VisaIssuedNo 
                FROM [Item] a WITH(NOLOCK) 
                LEFT JOIN [VAT Posting Setup] v ON a.[VAT Prod_ Posting Group]=v.[VAT Prod_ Posting Group] 
                LEFT JOIN [Item Unit of Measure] iu WITH (NOLOCK) ON a.[No_]=iu.[Item No_] AND a.[Sales Unit of Measure]=iu.[Code] 
                LEFT JOIN [Item Unit of Measure] au WITH (NOLOCK) ON a.[No_]=au.[Item No_] AND a.[Purch_ Unit of Measure]=au.[Code] 
                WHERE a.[Blocked]=0 ${optw} ORDER BY a.[No_];`; //AND v.[VAT Bus_ Posting Group]=N'"+VATBusPostingGroup+"' AND r.[No_] NOT IN (SELECT [Item No_] FROM [Item By Project] WHERE [Project No_] = N'" + pno + "')
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name + " " + item.No, //item.SearchName + " " +
                    value: item.No,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListCampaign = async (idsql, pwsql,Source_Code,Responsibility_Center,Customer_No,Posting_Date,Item_No,returnType) => {
        let result = ({ value: [] });
        let strSQL = `SELECT h.[No_] [No],h.[Description] FROM [Campaign] AS h LEFT JOIN  [Sales Line Discount] AS l ON h.[No_] = l.[Sales Code] 
                WHERE (h.[Block] = 2) AND h.[Club No_]=N'B' AND h.[Sales Type]=0 AND ISNULL(l.[Item Code],'') = N'${Item_No}' ---[Club No_]=B Dòng hàng, A bill  / [Sales Type]:0 Buôn, 1 Lẻ
                AND (ISNULL(h.[Source Code],'')=N'${Source_Code}' OR ISNULL(h.[Source Code],'')=N'') 
                AND (ISNULL(h.[Responsibility Center],'')=N'${Responsibility_Center}' OR ISNULL(h.[Responsibility Center],'')=N'') 
                AND (ISNULL(h.[Customer No_],'')=N'${Customer_No}' OR ISNULL(h.[Customer No_],'')=N'') 
                AND CONVERT(date,'${Posting_Date}') >= CONVERT(date, h.[Starting Date]) 
                AND CONVERT(date, h.[Ending Date])>= CONVERT(date,'${Posting_Date}') 
                GROUP BY h.[No_],h.[Description] 
                ORDER BY h.[No_],h.[Description]`; 
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                if(returnType===1){//get code CTKM
                    let code = "";
                    for(let i=0;i<p.length;i++){
                        if(i>0){
                            code += "|";
                        }
                        code += AccessData.IsDBNULL(p[i].No,"");
                    }
                    result.value.push(code);
                }else{
                    const ListData = p.map((item) => ({
                        label: item.Name + " " + item.No,
                        value: item.No,
                        item: item
                    }));
                    result.value.push(ListData);
                }                
            }
        }
        return result;
    }
    static GetVATPostingSetup = async (idsql, pwsql, VATBus, VATProd) => {
        let result = ({ value: [] });
        let strSQL = `SELECT TOP 1 a.[VAT Bus_ Posting Group] VATBusPostingGroup
            ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
            ,a.[VAT Calculation Type] VATCalculationType
            ,a.[VAT %] VATPer
            ,a.[Unrealized VAT Type] UnrealizedVATType
            ,a.[Adjust for Payment Discount] AdjustforPaymentDiscount
            ,a.[Sales VAT Account] SalesVATAccount
            ,a.[Sales VAT Unreal_ Account] SalesVATUnrealAccount
            ,a.[Purchase VAT Account] PurchaseVATAccount
            ,a.[Purchase VAT Unreal_ Account] PurchaseVATUnrealAccount
            ,a.[Reverse Sales VAT Acc_] ReverseSalesVATAcc
            ,a.[Reverse Purchase VAT Acc_] ReversePurchaseVATAcc
            ,a.[VAT Identifier] VATIdentifier
            ,a.[Purchase Tax Account] PurchaseTaxAccount
            ,a.[Purchase Tax VAT Acc_] PurchaseTaxVATAcc
            ,a.[RowID] RowID
            ,a.[Source Code] SourceCode
            FROM [VAT Posting Setup] a
            WHERE a.[VAT Bus_ Posting Group]=N'${VATBus}' AND a.[VAT Prod_ Posting Group]=N'${VATProd}'`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                result.value.push(p);
            }
        }
        return result;
    }
    static GetPaymentTermsSetup = async (idsql, pwsql, PaymentTermCode) => {
        let result = ({ value: [] });
        let strSQL = `SELECT h.Code, h.Description,l.[Due Date Calculation] [DueDateCalculation],l.[Percent Paid] [PercentPaid],l.[Discount %] [Discount]
            FROM [Payment Term] h LEFT JOIN [Payment Terms] l ON h.[Code]=l.[Code]
            ${PaymentTermCode!==""?" WHERE h.Code=N'"+PaymentTermCode+"' ":""}
            ORDER BY l.[Due Date Calculation],h.Code`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                result.value.push(p);
            }
        }
        return result;
    }
    static GetListCurrency = async (idsql, pwsql, optw , OverRate1=0) => {
        let result = ({ value: [] });
        let strSQL = `SELECT r.[Code],r.[Name],r.[Description],r.[LCY Currency] [LCYCurrency], isnull((SELECT TOP 1 b.[Relational Exch_ Rate Amount] 
         FROM [Currency Exchange Rate] b WITH (NOLOCK) WHERE b.[Currency Code] = r.[Code] AND GETDATE() >= b.[Starting Date] ORDER BY b.[Starting Date] DESC),1) AS [Factor] 
         FROM [Currency] r WITH (NOLOCK) WHERE 1=1 ${optw} ORDER BY r.[Code];`;
        
        // if (code !== "") {strSQL += " AND r.[Code] = N'" + code + "' ";}
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.filter((item)=>{
                    return parseFloat(item.Factor) > OverRate1;
                })
                .map((item) => ({
                    label: item.Code + " " + item.Name + " " + this.FormatCurrency(item.Factor, 2, ","),
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListNoSeriesLine = async (idsql, pwsql,strVAdd, NumberSequence, optw) => {
        let result = ({ value: [] });
        let strSQL = ` SELECT l.[RowID],l.[Code],l.[Starting No_] StartingNo,l.[Description],l.[Source Code] [SourceCode],l.[Responsibility Center] [ResponsibilityCenter] ${strVAdd}
            FROM [No_ Series Line] l JOIN [Number Sequence] s ON l.[Series Code]=s.[${NumberSequence}] 
            ${optw && optw!==""?" WHERE 1=1 " + optw:""}
        `;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];  
             if(list.length > 0){
                const ListData = list.map((item) => ({
                    item: item,
                    label: item.StartingNo + " " + item.Description  + " " + item.Code,
                    value: item.Code 

                }));
                result.value.push(ListData);
            }            
        }  
        return result;      
    }
    static GetListDimension = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[Code] Code
                    ,a.[Name] Name
                    ,a.[Code Caption] CodeCaption
                    ,a.[Filter Caption] FilterCaption
                    ,a.[Description] Description
                    ,a.[Blocked] Blocked
                    ,a.[Consolidation Code] ConsolidationCode
                    ,a.[Map-to IC Dimension Code] MaptoICDimensionCode
                    ,a.[ExtCode] ExtCode
                    ,a.[ExtDim] ExtDim
                    ,a.[ExtTotaling] ExtTotaling
                    ,a.[Starting Date] StartingDate
                    ,a.[Ending Date] EndingDate
                    ,a.[Table ID] TableID
                    ,a.[Dimension Group] DimensionGroup
                    ,a.[RowID] RowID
                    FROM [Dimension] a ${optw} 
            ORDER BY a.[Code],a.[Name] `;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListDimensionValue = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[Dimension Code] DimensionCode,a.[Code] Code,a.[Name] Name,a.[Dimension Value Type] DimensionValueType,a.[Totaling] Totaling,a.[Blocked] Blocked,a.[Consolidation Code] ConsolidationCode,a.[Indentation] Indentation,a.[Global Dimension No_] GlobalDimensionNo,a.[Map-to IC Dimension Code] MaptoICDimensionCode,a.[Map-to IC Dimension Value Code] MaptoICDimensionValueCode,a.[Description] Description,a.[Start Date] StartDate,a.[End Date] EndDate,a.[CodeP] CodeP,a.[Dimension Value Code] DimensionValueCode,a.[Unit Cost] UnitCost,a.[Department] Department,a.[Employee No_] EmployeeNo,a.[Expense Type] ExpenseType,a.[GL Account No_] GLAccountNo,a.[RowID] RowID,a.[Source Code] SourceCode
            FROM [Dimension Value] a ${optw} 
            ORDER BY a.[Dimension Code],a.[Code] `;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListSalesPriceItem = async (idsql, pwsql, optw="",returnType,Posting_Date="",Customer_Price_Group="",Customer_No="",Source_Code="",Responsibility_Center="",Unit_of_Measure_Code="",Vendor_No="") => {
        let result = ({ value: [] });
        if(Posting_Date===""){
            Posting_Date = moment(new Date()).format("yyyy-MM-DD");
        }
        let strSQL = `SELECT s.[RowID],s.[Item No_] ItemNo,s.[Sales Type] SalesType,s.[Sales Code] SalesCode,
            s.[Unit of Measure Code] UnitofMeasureCode,i.[Qty_ per Unit of Measure] Qtyper,s.[Unit Price] UnitPrice,s.[Vendor No_] VendorNo,
            s.[Source Code] [SourceCode],s.[Responsibility Center] [ResponsibilityCenter]
            FROM [Sales Price] s WITH (NOLOCK) LEFT JOIN [Item Unit of Measure] i WITH (NOLOCK) ON s.[Item No_] = i.[Item No_] AND s.[Unit of Measure Code] = i.[Code] 
            WHERE '${Posting_Date}' BETWEEN s.[Starting Date] AND s.[Ending Date] 
            ${optw !== "" ? optw : ""} `;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) { //SalesType: 0. Tất cả, 1.Nhóm giá bán, 2.Khách hàng
                if(returnType && returnType===1){//return only rows sales price
                    let up = 0;
                    const newData = p.filter((item) => {
                        let saty = AccessData.IsDBNULL(item.SalesType, "");
                        let saco = AccessData.IsDBNULL(item.SalesCode,"");
                        let sc = AccessData.IsDBNULL(item.SourceCode,"");
                        let rp = AccessData.IsDBNULL(item.ResponsibilityCenter,"");
                        let uom = AccessData.IsDBNULL(item.UnitofMeasureCode,"");
                        let vn = AccessData.IsDBNULL(item.VendorNo,"");
                        return saty===2 && saco===Customer_No && (sc===Source_Code||sc==="") && (rp===Responsibility_Center||rp==="")
                        && uom===Unit_of_Measure_Code && (vn===Vendor_No||vn==="");
                    });
                    if(newData && parseInt(newData.length)>0){
                        up = parseFloat(AccessData.IsDBNULL(newData[0].UnitPrice,0));
                    }
                    if(up===0){
                        const newData2 = p.filter((item) => {
                            let saty = AccessData.IsDBNULL(item.SalesType, "");
                            let saco = AccessData.IsDBNULL(item.SalesCode, "");
                            let sc = AccessData.IsDBNULL(item.SourceCode, "");
                            let rp = AccessData.IsDBNULL(item.ResponsibilityCenter, "");
                            let uom = AccessData.IsDBNULL(item.UnitofMeasureCode, "");
                            let vn = AccessData.IsDBNULL(item.VendorNo, "");
                            return (saty === 1 && saco === Customer_Price_Group) && (sc === Source_Code || sc === "") && (rp === Responsibility_Center || rp === "")
                                && uom === Unit_of_Measure_Code && (vn === Vendor_No || vn === "");
                        });
                        if (newData2 && parseInt(newData2.length)>0) {
                            up = parseFloat(AccessData.IsDBNULL(newData2[0].UnitPrice, 0));
                        }
                        if(up===0){
                            const newData3 = p.filter((item) => {
                                let saty = AccessData.IsDBNULL(item.SalesType, "");
                                let saco = AccessData.IsDBNULL(item.SalesCode, "");
                                let sc = AccessData.IsDBNULL(item.SourceCode, "");
                                let rp = AccessData.IsDBNULL(item.ResponsibilityCenter, "");
                                let uom = AccessData.IsDBNULL(item.UnitofMeasureCode, "");
                                let vn = AccessData.IsDBNULL(item.VendorNo, "");
                                return saty === 0 && saco === "" && (sc === Source_Code || sc === "") && (rp === Responsibility_Center || rp === "")
                                    && uom === Unit_of_Measure_Code && (vn === Vendor_No || vn === "");
                            });
                            if (newData3 && parseInt(newData3.length)>0) {
                                up = parseFloat(AccessData.IsDBNULL(newData3[0].UnitPrice, 0));
                            }
                        }
                    }
                    result.value.push(up);
                }else{
                    const ListData = p.map((item) => ({
                        label: item.ItemNo + " " + item.SalesType + " " + item.SalesCode + " " + item.UnitofMeasureCode + " " + item.Qtyper + " " + item.UnitPrice + " " + item.VendorNo,
                        value: item.RowID,
                        item: item
                    }));
                    result.value.push(ListData);
                }
            }
        }
        return result;
    }
    static GetListVATPro = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL =`SELECT [RowID],[VAT Prod_ Posting Group] VATProCode,[VAT %] VAT  FROM [VAT Posting Setup] WITH (NOLOCK) WHERE 1=1 ${optw !== "" ? optw : ""} ORDER BY [VAT %];`;
        // [VAT Bus_ Posting Group] = N'" + VATBusPostingGroup + "' 
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.VATProCode + " " + item.VAT,
                    value: item.VATProCode,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListListUnitItem = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT i.[RowID],i.[Item No_] [ItemNo],i.[Code],i.[Qty_ per Unit of Measure] [Qtyper],u.[Description] 
        FROM [Item Unit of Measure] i WITH (NOLOCK) LEFT JOIN [Unit of Measure] u WITH (NOLOCK) ON i.[Code] = u.[Code]
        WHERE 1=1 ${optw} ORDER BY i. [Qty_ per Unit of Measure];`;
       // i. [Item No_] = N'" + lNo + "' 
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description + " " + item.Qtyper,
                    value: item.Code,
                    item: item
                }));
                result.value.push(ListData);
            }
        }
        return result;
    }
    static GetListProject = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT a.[RowID] [RowID],a.[Project Posting Group] [ProjectPostingGroup],a.[No_] [No],a.[Name] [Name],a.[Account Type] [AccountType],a.[Totaling] [Totaling],c.[Currency Code] [CurCode],c.[VAT Bus_ Posting Group] [VATBPG],
                a.[Description] [Description],a.[Search Description] [SearchDescription],a.[Bill-to Customer No_] [BilltoCustomerNo],a.[Creation Date] [CreationDate],
                a.[Starting Date] [StartingDate],a.[Ending Date] [EndingDate],a.[Completion Date] [CompletionDate],a.[Deadline] [Deadline],a.[Status] [Status],a.[Blocked] [Blocked],a.[Profile Amount] [ProfileAmount],
                a.[Last Date Modified] [LastDateModified],a.[Vendor No_] [VendorNo],a.[Investor] [Investor],c.[Name] [InvestorName],a.[Contact] [Contact],a.[Source Code] [SourceCode],a.[Comments],a.[Description 3] [Description3],
                a.[Responsibility Center] [ResponsibilityCenter],a.[Login ID] [LoginID],a.[Type] [Type],a.[Bill-to Name] [BilltoName],a.[System Date] [SystemDate],a.[Open Date] [OpenDate],
                a.[Duration],a.[VAT Base Amount] [VATBaseAmount],a.[VAT Amount] [VATAmount],c.[VAT Bus_ Posting Group] VATBusPostingGroup
                FROM [Project] a LEFT JOIN [Customer] c ON a.[Investor]=c.[No_]                  
                ${optw}       
                ORDER BY a.[RowID] DESC`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            const ListData = list.map((item) => ({
                label: item.No + " " + item.Name,
                value: item.No,
                item: item
            }));
            result.value.push(ListData);
        }

        return result;
    }
    static sqlUpdate = async (tableName, rowUpdate, table, dataUpdate, listTypeOf) => {
        let strSQL = "UPDATE " + tableName + " set ";
        for (let i = 1; i < dataUpdate.length; i++) {
            if (listTypeOf[i] === "string") {
                if (AccessData.IsDBNULL(table[dataUpdate[i]], "").length === 16 && table[dataUpdate[i]][4] === '-' && table[dataUpdate[i]][7] === '-')
                {
                    table[dataUpdate[i]] += ':00';  //Add second
                    strSQL += "" + rowUpdate[i] + " = N'" + AccessData.IsDBNULL(table[dataUpdate[i]], "") + "',";
                }
            }
            else if (listTypeOf[i] === "number")
            {
                strSQL += "" + rowUpdate[i] + " = " + AccessData.IsDBNULL(table[dataUpdate[i]], 0) + ",";
            }
            else if (listTypeOf[i] === "object") //Ngày
                strSQL += "" + rowUpdate[i] + " = N'" + AccessData.IsDBNULL(table[dataUpdate[i]], "").format('yyyy/MM/DD').toString() + "',";
        }
        let sqlUpdate = strSQL.slice(0, -1);
        sqlUpdate += " Where [RowID] = " + table.RowID;


        return sqlUpdate;
    }
    static SQLInsert = async (tableName, columnTable, columnTableNoBracket, table, data, listTypeOf, idsql, pwsql) => {
        let strcolin = "";
        for (let i = 0; i < columnTable.length; i++) {
            strcolin += columnTable[i] + ", ";
        }
        strcolin = strcolin.slice(0, -2);
        let sqlGetColumn = await AccessData.GetListColumnTableDatabase(
            idsql,
            pwsql,
            tableName,
            strcolin
        );
        let sqlInsert = sqlGetColumn.value[0];
        for (let i = 1; i < columnTable.length; i++) {
            if (listTypeOf[i] === "string") {
                if (AccessData.IsDBNULL(table[data[i]], "").length === 16 && table[data[i]][4] === '-' && table[data[i]][7] === '-') table[data[i]] += ':00';  //Add second           
                sqlInsert = sqlInsert.replaceAll(`_0${columnTableNoBracket[i]}0_`, AccessData.IsDBNULL(table[data[i]], "").toString());
            }
            else if (listTypeOf[i] === "number")
                sqlInsert = sqlInsert.replaceAll(`_0${columnTableNoBracket[i]}0_`, AccessData.IsDBNULL(table[data[i]], 0).toString());
            else if (listTypeOf[i] === "object") {

                sqlInsert = sqlInsert.replaceAll(`_0${columnTableNoBracket[i]}0_`, AccessData.IsDBNULL(moment(table[data[i]].format('yyyy-MM-DD')).toString(), ""));
            }
        }
        return sqlInsert;
    }
    static UploadFileServer = async (id, pw, PathUpload, fileName, b64) => {
        let result = ({ value: [] });
        let char = "";
        char = "&";
        fileName = fileName.replaceAll(char, '');
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<UploadFile xmlns='http://tempuri.org/'>";
        xmls += "<id>" + id + "</id>";
        xmls += "<pw>" + pw + "</pw>";
        xmls += "<FilesaveURL>" + PathUpload + "</FilesaveURL>";
        xmls += "<fileName>" + fileName + "</fileName>";
        xmls += "<uploadFileAsBase64String>" + b64 + "</uploadFileAsBase64String>";
        xmls += "</UploadFile>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        // console.log(b64);
        let URL = this.getURLAPI();
        await axios.post(URL + 'UploadFile', xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8', } })
            .then((response) => {
                var str = response.data;
                var nStart = str.indexOf('<UploadFileResult>"T"</UploadFileResult>');
                if (nStart > 0) {
                    result.value.push(["success"]);
                } else { result.value.push(["1.Upload file error \n\r"]); }
            })
            .catch(function (error) {
                result.value.push(["2. Upload file error."]);
                console.log("2. Error set data to database.\n\r" + error);
            })
            .then(function () {
            }
            );
        return result;
    }
    static GetTextWithOutSpecialCharacter = async (src) => {
        let result = "";
        if (this.IsDBNULL(src, "") !== "") {
            result = src.replace(/[^a-zA-Z0-9]/g, '');
        } else {
            result = "Error, Don't entered the text first!!!";
        }
        return result;
    }
    static GenerateCBR5Code = async (idsql, pwsql, colNumSe, userID, Opt = "") => {
        const generateOrderNo = await this.GenerateOrderNo(idsql, pwsql, colNumSe, Opt);
        const generateOrderNoArr = generateOrderNo.split("/");
        // Get Department by UserID
        const strSQL = `select c.[Code] from [User Setup] a join [Employee] b on a.[Employee No_]=b.[No_] 
        join [Department] c on c.[Code] =b.[Department] 
            where a.[User ID]='${userID}'`
        const response = await this.GetDataTable(idsql, pwsql, strSQL);
        let departmentCode = "";
        if (response) {
            departmentCode = response.value[0][0]?.Code;
        }
        return `${generateOrderNoArr[1]}.${new Date().getFullYear()}/${generateOrderNoArr[0]}.${departmentCode}`;
    }
    static GetAuthentication = async (uid, upw) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GetAuthentication xmlns='http://tempuri.org/'>";
        xmls += "<uid>" + uid + "</uid>";
        xmls += "<upw>" + upw + "</upw>";
        xmls += "<opt>9999</opt>";
        xmls += "</GetAuthentication>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";

        await axios.post(this.getURLAPI() + 'GetAuthentication',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            let nS = '<GetAuthenticationResult>';
            let nE = '</GetAuthenticationResult>';
            if (str.indexOf(nS + '"F01"' + nE) > -1) {
                result.value.push("F01");
            } else if (str.indexOf(nS + '"F02"' + nE) > -1) {
                result.value.push("F02");
            } else if (str.indexOf(nS + '"F03"' + nE) > -1) {
                result.value.push("F03");
            } else {
                let nStart = str.indexOf(">{");
                let nEnd = str.indexOf("}<");
                if (nStart > -1 && nEnd > -1) {
                    let arr = str.substring(nStart + 1, nEnd + 1);
                    let obj = JSON.parse(arr);
                    let tb = obj.Table;
                    result.value.push(tb);
                } else {
                    result.value.push("F04");
                    console.log(str);
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetMenuUser = async (idsql, pwsql, uid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GetMenuUser xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<uid>" + uid + "</uid>";
        xmls += "</GetMenuUser>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'GetMenuUser',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            let nS = '<GetMenuUserResult>';
            let nE = '</GetMenuUserResult>';
            if (str.indexOf(nS + '"F00"' + nE) > -1) {
                result.value.push("F00");
            } else if (str.indexOf(nS + '"F01"' + nE) > -1) {
                result.value.push("F01");
            } else {
                let nStart = str.indexOf(">{");
                let nEnd = str.indexOf("}<");
                if (nStart > -1 && nEnd > -1) {
                    let arr = str.substring(nStart + 1, nEnd + 1);
                    let obj = JSON.parse(arr);
                    let tb = obj.Table;
                    result.value.push(tb);
                } else {
                    result.value.push("F04");
                    console.log(str);
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static ResetAuthentication = async (idsql, pwsql, uid, upw) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<ResetAuthentication xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<uid>" + uid + "</uid>";
        xmls += "<upw>" + upw + "</upw>";
        xmls += "</ResetAuthentication>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        let URL = this.getURLAPI();
        await axios.post(URL + 'ResetAuthentication',
            xmls,
            {
                headers:
                    { 'Content-Type': 'text/xml; charset=utf-8' }
            })
            .then((response) => {
                let str = response.data;
                let nS = '<ResetAuthenticationResult>';
                let nE = '</ResetAuthenticationResult>';
                if (str.indexOf(nS + '"S00"' + nE) > -1) {
                    result.value.push("S00");
                } else if (str.indexOf(nS + '"F01"' + nE) > -1) {
                    result.value.push("F01");
                } else if (str.indexOf(nS + '"F02"' + nE) > -1) {
                    result.value.push("F02");
                } else if (str.indexOf(nS + '"F03"' + nE) > -1) {
                    result.value.push("F03");
                } else if (str.indexOf(nS + '"F04"' + nE) > -1) {
                    result.value.push("F04");
                } else if (str.indexOf(nS + '"F05"' + nE) > -1) {
                    result.value.push("F05");
                } else {
                    result.value.push("F04");
                    console.log(str);
                }
            })
            .catch(function (error) {
                result.value.push(["2. Error set data to database."]);
                console.log("2. Error set data to database.\n\r" + error);
            })
            .then(function () {
            }
            );
        return result;
    }
    static ValidateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/) ? true : false;
    };
    static ValidatePhonenumber = (phonenumber) => {
        return String(phonenumber)
            .toLowerCase()
            .match(/(0[3|5|7|8|9])+([0-9]{8})\b/g) ? true : false;
    };
    static convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            let baseURL = "";
            let reader = new FileReader();

            reader.readAsDataURL(file);

            reader.onload = () => {
                baseURL = reader.result.split(";base64,")[1];
                resolve(baseURL);
            };

            reader.onerror = () => {
                reject(reader.error);
            };
        });
    };
    static GetListFile = (list) => {
        let result = ([]);
        if (list.length > 0) {
            //const fileObjs = list.map((item, index) => ({
            // base64URL: base64,
            // name: files[index].name,
            //type: files[index].name.split(".").pop(),
            // file:files[index]                        
            //}));    

            let newdt = list.filter((item) => {
                return this.IsDBNULL(item.FileName, "") !== "";
            }).map((item) => ({
                filename: item.FileName,
                filetype: item.FileName.split(".").pop().trim()
            }));

            //console.log("list",list[0]);
            // for(let i=0;i<list.length;i++){
            //     let item = list[i];
            //     if(this.IsDBNULL(item.FileName,"")!==""){
            //         let [aname,atype] = item.FileName.split(".");
            //         result.filename.push(item.FileName);
            //         result.filetype.push(atype);
            //     }
            // }
            result = newdt;
        }
        return result;
    }
    static SendMailWorkBase = async (id, pw, type, recipientsmail, bodymail, subjectmail, workname, projectname, catename, level, leader, department, startingdate, endingdate, description, status, statusname,url) => {
        let result = ({ value: [] });
        let strSQL = "";
        if (type === 0) {
            strSQL = `EXECUTE [dbo].[SendWorkToEmployee] 
            N'${profilenameWB}'
            ,N'${recipientsmail}'
            ,N'${bodymail}'
            ,N'${subjectmail}'
            ,N'${workname}'
            ,N'${projectname}'
            ,N'${catename}'
            ,N'${level}'
            ,N'${leader}'
            ,N'${department}'
            ,N'${startingdate}'
            ,N'${endingdate}'
            ,N'${description}'
            ,${status}
            ,N'${statusname}'
            ,N'${this.urlcheck + url}';`;
        }
        let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
        await axios.post(this.getURLAPI() + 'getDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            //var str = response.data;
            //console.log("SendMailWorkBase",str)
            // var nStart = str.indexOf(">{");
            // var nEnd = str.indexOf("}<");
            // let arr = str.substring(nStart + 1, nEnd + 1);
            // let obj = JSON.parse(arr);
            // let tb = obj.Table;
            result.value.push(["success"]);
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetDataTableOffline = async (id, pw, strSQL) => {
        let result = ({ value: [] });
        let xmls = this.GetxlmsgetDatatable(id, pw, strSQL).toString().replaceAll('<opt>0</opt>','<opt>'+id+'</opt>');
        await axios.post(this.getURLAPI() + 'getDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            result.value.push(tb);
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static SendMailRequestInformation  = async (id, pw, type, recipientsmail, bodymail, subjectmail, documentno, requirementname, title, requestername,  department, requirementtype,approverID,file="") => {
        let result = ({ value: [] });
        let strSQL = "";
        if (type === 1) {
            strSQL = `EXECUTE [dbo].[SendRequestInformation]
                    N'${profilenameWB}',
                    N'${recipientsmail}',
                    N'${bodymail}',
                    N'${subjectmail}',
                    N'${requirementname}',
                    N'${documentno}',
                    N'${title}',
                    N'${requestername}',
                    N'${department}',
                    N'${requirementtype}',
                    N'${approverID};`;
            //strSQL += status; // Không cần N' cho status vì nó có thể là số
        }
        else if(type===2){
            strSQL = `EXECUTE [dbo].[SendApproveInformation]
                    N'${profilenameWB}',
                    N'${recipientsmail}',
                    N'${bodymail}',
                    N'${subjectmail}',
                    N'${requirementname}',
                    N'${documentno}',
                    N'${title}',
                    N'${requestername}',
                    N'${department}',
                    N'${requirementtype}',
                    N'${approverID}';`;
        }
        else if(type===6){
            strSQL = `EXECUTE [dbo].[SendRejectedInformation]
                    N'${profilenameWB}',
                    N'${recipientsmail}',
                    N'${bodymail}',
                    N'${subjectmail}',
                    N'${requirementname}',
                    N'${documentno}',
                    N'${title}',
                    N'${requestername}',
                    N'${department}',
                    N'${requirementtype}',
                    N'${approverID}';`;
        }
        else if(type===5){
            strSQL = `EXECUTE [dbo].[SendRequiredToUpdateInformation] 
                    N'${profilenameWB}', 
                    N'${recipientsmail}', 
                    N'${bodymail}', 
                    N'${subjectmail}', 
                    N'${requirementname}', 
                    N'${documentno}', 
                    N'${title}', 
                    N'${requestername}', 
                    N'${department}', 
                    N'${requirementtype}',
                    N'${approverID}';`;
        }
        else if(type===7){
            strSQL = `EXECUTE [dbo].[SendBKTTInspectorInformation] 
                    N'${profilenameWB}', 
                    N'${recipientsmail}', 
                    N'${bodymail}', 
                    N'${subjectmail}', 
                    N'${requirementname}', 
                    N'${documentno}', 
                    N'${title}', 
                    N'${requestername}', 
                    N'${department}', 
                    N'${requirementtype}',    
                    N'${approverID}';`;
            //strSQL += "N'" + file + "', ";

        }
        else if(type===8){
            strSQL = `EXECUTE [dbo].[SendSeniorLeadersInformation] 
                    N'${profilenameWB}', 
                    N'${recipientsmail}', 
                    N'${bodymail}', 
                    N'${subjectmail}', 
                    N'${requirementname}', 
                    N'${approverID}',
                    N'${file}';`;
        }

        let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
        await axios.post(this.getURLAPI() + 'getDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            //var str = response.data;
            //console.log("SendMailWorkBase",str)
            // var nStart = str.indexOf(">{");
            // var nEnd = str.indexOf("}<");
            // let arr = str.substring(nStart + 1, nEnd + 1);
            // let obj = JSON.parse(arr);
            // let tb = obj.Table;
            result.value.push(["success"]);
        }).catch(
            err=>{
                throw new Error('Lỗi khi gửi mail');
            }
        );
        return result;
    }
    static GetDataBySQL = async (id, pw, strSQL) => {
        try {
            let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
            const response = await axios.post(this.getURLAPI() + 'getDataTable',
                xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
            )
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            let tb = obj.Table;
            return tb;
        } catch (e) {
            throw new Error(`${e.message}---sql: ${strSQL}`);
        }
    }
    /**
     * 
     * @param {*} id 
     * @param {*} pw 
     * @param {*} tablename array chứa danh sách các bảng cần insert.
     *  VD: ["Employee","Vendor"]
     * @param {*} ColInsert array chứa các chuỗi, mỗi chuỗi là các cột trong bảng cần insert. 
     * VD:["[Document No_],[Line No_],[Sell-to Customer No_]","[Bill-to Name],[Description],[Type],[No_]"];
     * @param {*} ColValue  array chứa value (thường là 1 object khi cần insert 1 bảng hoặc là 1 array chứa object đối với trường hợp muốn insert 1 bảng nhiều dòng) cần insert tương ứng cho ColInsert
     * VD:[tbSalesHeader,tbSalesLine]-->tbSalesHeader tương ứng là object hoặc array 
     * @param {*} Change array chứa các chuỗi, mỗi chuỗi là các cột trong bảng cần replace theo giá trị mong muốn khác với trong value
     * VD:[["[No_]","[Applies-to Doc_ No_]"], ["[Document No_]"]] --> mỗi array con là các cột cần thay đổi tương ứng với bảng trong tablename
    * @returns 
     */
    static GetListColumnTableMultiDatabase = async (id, pw, tablename = [], ColInsert = [], ColValue = [], Change = []) => {
        let strSQL = " ";
        let result = ({ value: [] });
        let resultHIE = "";
        for (let i = 0; i < tablename.length; i++) {
            strSQL = `SELECT [COLUMN_NAME],[DATA_TYPE],[IS_NULLABLE],COLUMNPROPERTY(object_id(TABLE_SCHEMA+'.'+TABLE_NAME), COLUMN_NAME, 'IsIdentity') as [IsIdentity] 
            FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = N'${tablename[i]}' ORDER BY [COLUMN_NAME];`;
            let xmls = this.GetxlmsgetDatatable(id, pw, strSQL);
            await axios.post(this.getURLAPI() + 'getDataTable',
                xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
            ).then((response) => {
                var str = response.data;
                var nStart = str.indexOf(">{");
                var nEnd = str.indexOf("}<");
                let arr = str.substring(nStart + 1, nEnd + 1);
                let obj = JSON.parse(arr);
                let tb = obj.Table;
                let RowColIn = "";
                let RowValIn = "";
                let vlc = ColInsert[i].toString().toLowerCase();
                for (let j = 0; j < tb.length; j++) {
                    let newData = tb[j];
                    let dt = newData.DATA_TYPE.toString().toLowerCase();
                    let cn = newData.COLUMN_NAME.toString();
                    let cn2 = "[" + cn.toLowerCase() + "]";
                    let ID = newData.IsIdentity;
                    if (ID === 0) {
                        if (RowColIn === "") { RowColIn = "[" + cn + "]"; } else { RowColIn += ",[" + cn + "]"; }
                        let svri = "";
                        if (dt === "bit") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "bigint") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "date") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(date,'" + i + "_0[" + cn + "]0_')"; } }
                        else if (dt === "datetime") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(datetime,'" + i + "_0[" + cn + "]0_')"; } }
                        else if (dt === "time") { if (vlc.indexOf(cn2) < 0) { svri = "GETDATE()"; } else { svri = "CONVERT(time,'" + i + "_0[" + cn + "]0_')"; } }
                        else if (dt === "decimal") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "float") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "image") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = i + "'_0[" + cn + "]0_'"; } }
                        else if (dt === "int") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "numeric") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "nvarchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'" + i + "_0[" + cn + "]0_'"; } }
                        else if (dt === "nchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'" + i + "_0[" + cn + "]0_'"; } }
                        else if (dt === "ntext") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "N'" + i + "_0[" + cn + "]0_'"; } }
                        else if (dt === "smallint") { if (vlc.indexOf(cn2) < 0) { svri = 0; } else { svri = i + "_0[" + cn + "]0_"; } }
                        else if (dt === "text") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = i + "'_0[" + cn + "]0_'"; } }
                        else if (dt === "varchar") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'" +i + "_0[" + cn + "]0_'"; } }
                        else if (dt === "char") { if (vlc.indexOf(cn2) < 0) { svri = "''"; } else { svri = "'" +i + "_0[" + cn + "]0_'"; } }
                        else { return console.log("Error, Unknow\r\nData type " + dt + " column " + cn, 1, 0); }
                        if (RowValIn === "") {
                            RowValIn = svri;
                        } else {
                            RowValIn += "," + svri;
                        }
                    }
                }
                let valuep = "";
                //kiểm tra xem ColValue có phải là 1 array hay không--> cần insert nhiều dòng trong 1 bảng
                if (Array.isArray(ColValue[i])) {
                    let regex = new RegExp(`${i}_0`, 'g');  //lấy ra ký tự đầu chuỗi tương ứng. VD: 0_0,1_0
                    valuep += "INSERT INTO [" + tablename[i] + "](" + RowColIn + ") VALUES "
                    for (var y = 0; y < ColValue[i].length; y++) {
                        if (ColValue[i].length - y !== 1) {  // kiểm tra xem nếu là phần tử khác phần tử cuối thì cộng chuỗi có dấu , phía sau
                            valuep += "(" + RowValIn.replace(regex, `${i}${y}_0`) + "),";  // Replace ký tự đầu chuỗi. VD: 0_0-->00_0
                        }
                        else {
                            valuep += "(" + RowValIn.replace(regex, `${i}${y}_0`) + ")";
                        }
                    }
                }
                else {
                    valuep = "INSERT INTO [" + tablename[i] + "](" + RowColIn + ") VALUES(" + RowValIn + ")"
                }
                result.value.push(valuep);
                strSQL = "";
            }).catch(function (error) { console.log(error); }).then(function () { }
            );
        }
        for (var i = 0; i < ColValue.length; i++) {
            let vlc2 = Change.length ? Change[i].toString() : [];

            for (var j = 0; j < ColInsert[i].split(',').length; j++) {
                if (vlc2.indexOf(ColInsert[i].split(',')[j]) < 0) {
                    if (Array.isArray(ColValue[i])) {
                        for (var z = 0; z < ColValue[i].length; z++) {
                            //replace giá trị của cột ColInsert tương ứng với ColValue --->ColValue là một array chứa nhiều object
                            result.value[i] = result.value[i].replaceAll(`${i}${z}_0` + ColInsert[i].split(',')[j] + '0_', ColValue[i][z][Object.keys(ColValue[i][z]).find(element => element === ColInsert[i].split(',')[j].replace(/[\[\]]/g, '').replace(/ /g, '').replace(/_/g, '').replace(/-/g, '').replace(/\(/g, '').replace(/\)/g, '').replace(/%/g, 'Per'))])
                        }
                    }
                    else {
                        result.value[i] = result.value[i].replaceAll(`${i}_0` + ColInsert[i].split(',')[j].trim() + '0_', ColValue[i][Object.keys(ColValue[i]).find(element => element === ColInsert[i].split(',')[j].trim().replace(/[\[\]]/g, '').replace(/ /g, '').replace(/_/g, '').replace(/-/g, '').replace(/\(/g, '').replace(/\)/g, '').replace(/%/g, 'Per'))])
                    }

                }
            }
            resultHIE += result.value[i] + ";"
        }
        return resultHIE;
    }
    static APIReleaseBOM = async (idsql, pwsql, docno,version,loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<ReleaseBOM xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<version>" + version + "</version>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</ReleaseBOM>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'ReleaseBOM',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf('<ReleaseBOMResult>"T"</ReleaseBOMResult>');
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                result.value.push([str.toString()]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReleasePlanning4WO = async (idsql, pwsql, docno,version,loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<ReleasePlanning4WO xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + version + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</ReleasePlanning4WO>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'ReleasePlanning4WO',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf('<ReleasePlanning4WOResult>"T"</ReleasePlanning4WOResult>');
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                result.value.push([str.toString()]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReleaseWorkOrder4WO = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<ReleaseWorkOrder4WO xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</ReleaseWorkOrder4WO>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'ReleaseWorkOrder4WO',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf('<ReleaseWorkOrder4WOResult>"T"</ReleaseWorkOrder4WOResult>');
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                result.value.push([str.toString()]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIGenerateProductionOrderByBatch= async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<GenerateProductionOrderByBatch xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>"+docno+"</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</GenerateProductionOrderByBatch>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'GenerateProductionOrderByBatch',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf('<GenerateProductionOrderByBatchResult>"T"</GenerateProductionOrderByBatchResult>');
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                result.value.push([str.toString()]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReleaseProductionOrder = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<ReleaseProductionOrder xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</ReleaseProductionOrder>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'ReleaseProductionOrder',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf('<ReleaseProductionOrderResult>"T"</ReleaseProductionOrderResult>');
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                result.value.push([str.toString()]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICopyPOHItemConsumption4VNP = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<CopyPOHItemConsumption4VNP xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</CopyPOHItemConsumption4VNP>";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'CopyPOHItemConsumption4VNP',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf('<CopyPOHItemConsumption4VNPResult>"T"</CopyPOHItemConsumption4VNPResult>');
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                result.value.push([str.toString()]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICopyWO2ItemTransferJournalChecked = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let s = "CopyWO2ItemTransferJournalChecked";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";   
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'CopyWO2ItemTransferJournalChecked',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"' + s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                nStart = str.indexOf(s3 + '"EXISTED"' + s4);
                if (nStart > 0) {
                    result.value.push(["existed"]);
                } else {
                    nStart = str.indexOf(s3);
                    var nEnd = str.indexOf(s4);
                    let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                    result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICopyWO2ItemIssue = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let s = "CopyWO2ItemIssue";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";  
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + 'CopyWO2ItemIssue',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"' + s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {
                nStart = str.indexOf(s3 + '"EXISTED"' + s4);
                if (nStart > 0) {
                    result.value.push(["existed"]);
                } else {
                    nStart = str.indexOf(s3);
                    var nEnd = str.indexOf(s4);
                    let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                    result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static ReturnSQLTableQuantityInOrder_BK = async (idsql, pwsql,typeresult,typegroupby,checkExpDate,ilnItem, ilnLocC, ilnResC, ilnSrcC, ilnLot, ilnVarC, PostDate,checkHaving, type, docno, rowid) => {
        //typeget:0 get table, 1 get string . type: 1 [Item Journal Line], 2 [Sales Order], 3 [Transfer Planning] 4 [Transfer Order] 5 [Purchase Return Require Shipping] 6 [Purchase Return Order]
        let result = ({ value: [] });        
        //let numPostdate = moment(PostDate).format('yyyy-MM-DD');
        let numNow = moment(new Date()).add(1, 'days').format('yyyy-MM-DD');

        let str1 = "";
        //str1 += `,F.[Lot No_] [LotNo],F.[Variant Code] [VariantCode],CONVERT(date,F.[Expiration Date]) [ExpirationDate] `;
        str1 += `SELECT F.[Item No_] [ItemNo],SUM(F.[Order Quantity]) [OrderQuantity],SUM(F.[Stock]) [Stock] ${typegroupby.replaceAll(".","F.")}
         FROM (`;
        if (PostDate !== "RemoveVE") {  //,A.[Lot No_],A.[Variant Code],A.[Expiration Date]
            str1 += `SELECT A.[Item No_],0 as [Order Quantity],SUM(A.[Valued Quantity]) as [Stock]
            ${typegroupby.replaceAll(".","A.")} FROM [Value Entry] A WITH (NOLOCK)
            WHERE CONVERT(Date,'${numNow}') > CONVERT(Date,A.[Posting Date])  ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
            if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
            if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
            if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
            if (ilnLot!=="-1") { 
                str1 += AccessData.CheckRange(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); 
            }
            if (ilnVarC!=="-1") { 
                str1 += AccessData.CheckRange(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); 
            }
            str1 += ` GROUP BY A.[Item No_] ${typegroupby.replaceAll(".","A.")
                //,A.[Lot No_],A.[Variant Code],A.[Expiration Date]
            } UNION ALL `;
        } 
        //else {
        //     str1 += `SELECT A.[Item No_],0 as [Order Quantity],SUM(A.[Quantity]) as [Stock]             
        //     ${typegroupby.replaceAll(".","A.")
        //         //A.[Lot No_],A.[Variant Code],A.[Expiration Date]
        //     }
        //     FROM [Item Lot Number] A WITH (NOLOCK) WHERE 1=1 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        //     if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        //     if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        //     if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        //     if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        //     if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        //     str1 += ` GROUP BY A.[Item No_] ${typegroupby.replaceAll(".","A.")
        //         //,A.[Lot No_],A.[Variant Code],A.[Expiration Date]
        //     }`;
        // }

        ///-- inner join [Item Journal Line Lot No_] B WITH (NOLOCK) on A.[Document No_]=B.[Document No_] and A.[Line No_]=B.[Line No_]
        str1 += `
        SELECT T.[Item No_],SUM(T.[Valued Quantity]) [Order Quantity],0 as [Stock]  ${typegroupby.replaceAll(".","T.")}`;//,T.[Lot No_],T.[Variant Code],T.[Expiration Date]
        str1 += ` FROM (
         SELECT A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],A.[Lot No_],A.[Expiration Date],A.[Quantity],
         (A.Quantity*A.[Qty_ per Unit of Measure]) [Valued Quantity],A.[Document No_],1 [DocumentType]
         FROM [Item Journal Line] A  WITH (NOLOCK)         
         WHERE A.[Document Type] = 1  ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 1) {
            if (docno.toString().length > 0) { str1 += "AND A.[Document No_] NOT IN (N'" + docno.toString() + "') "; }//AND B.[Document No_] NOT IN (N'" + docno.toString() + "')
            if (parseInt(rowid) > 0) { str1 += " AND A.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
         UNION ALL 
         SELECT A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],A.[Lot No_],A.[Expiration Date],A.Quantity,
         (A.Quantity*A.[Qty_ per Unit of Measure]) [Valued Quantity],A.[Document No_],3 [DocumentType]
         FROM [Item Journal Line] A  WITH (NOLOCK) 
         WHERE A.[Document Type] = 3 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""} `;//AND A.[No_] NOT IN (SELECT [Originally Ordered No_] FROM [Item Journal Header] WITH (NOLOCK) GROUP BY [Originally Ordered No_])
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 1) {
            if (docno.toString().length > 0) { str1 += " AND A.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND A.[RowID] NOT IN (" + rowid + ")"; }
        }  
        //Phiếu chuyển kho sản xuất   
        str1 += `
         UNION ALL 
         SELECT A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],A.[Lot No_],A.[Expiration Date],A.Quantity,
         (A.Quantity*A.[Qty_ per Unit of Measure]) [Valued Quantity],A.[Document No_],5 [DocumentType]
         FROM [Item Journal Line] A  WITH (NOLOCK) 
         WHERE A.[Document Type] = 5 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}
         `;//AND A.[No_] NOT IN (SELECT [Originally Ordered No_] FROM [Item Journal Header] WITH (NOLOCK) GROUP BY [Originally Ordered No_])
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 1) {
            if (docno.toString().length > 0) { str1 += " AND A.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND A.[RowID] NOT IN (" + rowid + ")"; }
        }        
        str1 += ` 
        UNION ALL 
         SELECT B.[No_] [Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],A.[Source Code],A.[Responsibility Center],B.[Lot No_],B.[Expiration Date],
         B.Quantity - B.[Quantity Shipped] [Quantity], (B.Quantity - B.[Quantity Shipped])*B.[Qty_ per Unit of Measure] [Valued Quantity],A.[No_] [Document No_],111 [DocumentType]
         FROM [Sales Order Header] A WITH (NOLOCK) inner join [Sales Order Line] B WITH (NOLOCK) on A.[No_]=B.[Document No_]
         WHERE B.Quantity - B.[Quantity Shipped] >0 ${ilnItem.toString()!==""?" AND B.[No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 2) {
            if (docno.toString().length > 0) { str1 += " AND A.[No_] NOT IN (N'" + docno.toString() + "') AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], 
         B.[To Location Code] [Location Code],A.[To Source Code] [Source Code],A.[To Responsibility Center] [Responsibility Center],B.[Lot No_],B.[Expiration Date],B.Quantity-B.[Quantity Shipped] Quantity, 
         (B.Quantity - B.[Quantity Shipped])*B.[Qty_ per Unit of Measure] [Valued Quantity],A.[No_] [Document No_],50 [DocumentType]
         FROM [Transfer Planning Header] A WITH (NOLOCK) inner join [Transfer Planning Line] B WITH (NOLOCK) on A.No_=B.[Document No_]
         WHERE A.Status > 2 AND A.[Transaction Type] = '0' AND (B.Quantity-B.[Quantity Shipped]) >0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'${ilnItem.toString()}'":""} `;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[To Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[To Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[To Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 3) {
            if (docno.toString().length > 0) { str1 += " AND A.[No_] NOT IN (N'" + docno.toString() + "') AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], 
         B.[To Location Code] [Location Code],A.[To Source Code] [Source Code],A.[To Responsibility Center] [Responsibility Center],B.[Lot No_],B.[Expiration Date],B.Quantity-B.[Quantity Shipped] Quantity, 
         (B.Quantity - B.[Quantity Shipped])*B.[Qty_ per Unit of Measure] [Valued Quantity],A.[No_] [Document No_],51 [DocumentType]
         FROM [Transfer Planning Header] A WITH (NOLOCK) inner join [Transfer Planning Line] B WITH (NOLOCK) on A.No_=B.[Document No_] 
         WHERE A.[Transaction Type] = '1' AND (B.Quantity-B.[Quantity Shipped]) > 0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""} `;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[To Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[To Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[To Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 3) {
            if (docno.toString().length > 0) { str1 += " AND A.[No_] NOT IN (N'" + docno.toString() + "') AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], 
         B.[From Location Code] [Location Code],A.[From Source Code] [Source Code],A.[From Responsibility Center] [Responsibility Center],B.[Lot No_],B.[Expiration Date],B.Quantity-B.[Quantity Shipped] Quantity, 
         (B.[Qty_ to Ship]*B.[Qty_ per Unit of Measure]) [Valued Quantity],A.[No_] [Document No_],52 [DocumentType]
         FROM [Transfer Order Header] A WITH (NOLOCK) inner join [Transfer Order Line] B WITH (NOLOCK) on A.No_=B.[Document No_]
         WHERE (B.Quantity-B.[Quantity Shipped]) >0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[From Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[From Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[From Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 4) {
            if (docno.toString().length > 0) { str1 += " AND A.[No_] NOT IN (N'" + docno.toString() + "') AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.No_ [Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],A.[Source Code],A.[Responsibility Center],B.[Lot No_],B.[Expiration Date],
         B.Quantity - B.[Quantity Received] Quantity, (B.Quantity - B.[Quantity Received])*B.[Qty_ per Unit of Measure] [Valued Quantity],A.[No_] [Document No_],53 [DocumentType]
         FROM [Purchase Return Require Shipping Header] A WITH (NOLOCK) inner join [Purchase Return Require Shipping Line] B WITH (NOLOCK) on A.[No_]=B.[Document No_]
         WHERE  B.Quantity - B.[Quantity Received] >0 ${ilnItem.toString()!==""?" AND B.[No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 5) {
            if (docno.toString().length > 0) { str1 += " AND A.[No_] NOT IN (N'" + docno.toString() + "') AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += `
        UNION ALL 
         SELECT B.No_ [Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],B.[Lot No_],B.[Expiration Date],
         B.Quantity - B.[Quantity Received] Quantity, (B.Quantity - B.[Quantity Received])*B.[Qty_ per Unit of Measure] [Valued Quantity],A.[No_] [Document No_],54 [DocumentType]
         FROM [Purchase Return Order Header] A WITH (NOLOCK) inner join [Purchase Return Order Line] B WITH (NOLOCK) on A.[No_]=B.[Document No_]
         WHERE  B.Quantity - B.[Quantity Received] > 0  ${ilnItem.toString()!==""?" AND B.[No_] = N'"+ilnItem.toString()+"'":""}  
         AND A.[No_] NOT IN ( SELECT [Applies-to Doc_ No_] FROM [Purchase Return Require Shipping Header]) `;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }        
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); 
        // str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); 
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 6) {
            if (docno.toString().length > 0) { str1 += " AND A.[No_] NOT IN (N'" + docno.toString() + "') AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += `)T
         GROUP BY T.[Item No_] ${typegroupby.replaceAll(".","T.")}`
         
        // ,T.[Lot No_],T.[Variant Code],T.[Expiration Date] 

        str1 += `) F ${checkExpDate} GROUP BY F.[Item No_]  ${typegroupby.replaceAll(".","F.")}`; //checkExpDate = WHERE 1=1 CONVERT(date,F.[Expiration Date]) > GETDATE()
        //str1 += `,F.[Lot No_],F.[Variant Code],CONVERT(date,F.[Expiration Date]) `;   

        if(checkHaving===1){
            str1 += ` HAVING SUM(F.[Stock]) - SUM(F.[Order Quantity]) > 0 `; 
        }    
        if(typeresult===0){    
            let h1 = await AccessData.GetDataTable(idsql,pwsql,str1);      
            if(h1){
                //result = h1.value[0]; 
                result.value.push(h1.value[0]);
            }
        }
        if(typeresult===1){result=str1;}    
        return result;
    }
    static ReturnSQLTableQuantityInOrder = async (idsql, pwsql,typeresult,typegroupby,checkExpDate,ilnItem, ilnLocC, ilnResC, ilnSrcC, ilnLot, ilnVarC, PostDate,checkHaving, type, docno, rowid) => {
        //typeget:0 get table, 1 get string . type: 1 [Item Journal Line], 2 [Sales Order], 3 [Transfer Planning] 4 [Transfer Order] 5 [Purchase Return Require Shipping] 6 [Purchase Return Order]
        let result = ({ value: [] });        
        //let numPostdate = moment(PostDate).format('yyyy-MM-DD');
        let numNow = moment(new Date()).add(1, 'days').format('yyyy-MM-DD');

        let str1 = "";
        str1 += `SELECT F.[Item No_] [ItemNo],SUM(F.[Order Quantity]) [OrderQuantity],SUM(F.[Stock]) [Stock] ${typegroupby.replaceAll(".","F.")}
         FROM (`;
        if (PostDate !== "RemoveVE") {  //,A.[Lot No_],A.[Variant Code],A.[Expiration Date]
            str1 += `SELECT A.[Item No_],0 as [Order Quantity],SUM(A.[Valued Quantity]) as [Stock]
            ${typegroupby.replaceAll(".","A.")}             
            FROM [vw_ValueEntry_Summary] A
            WHERE CONVERT(Date,'${numNow}') > A.[Posting Date] 
            ${ilnSrcC.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0) :``}
            ${ilnResC.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0) :``}
            ${ilnLocC.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnResC.toString(), 0) :``}
            ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}
            ${ilnLot!=="-1"?AccessData.CheckRange(" AND ", "A.[Lot No_]", ilnLot.toString(), 0):""}
            ${ilnVarC!=="-1"?AccessData.CheckRange(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0):""}
            `;
            //if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
            // if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
            // if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
            // if (ilnLot!=="-1") { 
            //     str1 += AccessData.CheckRange(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); 
            // }
            // if (ilnVarC!=="-1") { 
            //     str1 += AccessData.CheckRange(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); 
            // }
            str1 += ` GROUP BY A.[Item No_] ${typegroupby.replaceAll(".","A.")
                //,A.[Lot No_],A.[Variant Code],A.[Expiration Date]
            } UNION ALL `;
        } 
        //else {
        //     str1 += `SELECT A.[Item No_],0 as [Order Quantity],SUM(A.[Quantity]) as [Stock]             
        //     ${typegroupby.replaceAll(".","A.")
        //         //A.[Lot No_],A.[Variant Code],A.[Expiration Date]
        //     }
        //     FROM [Item Lot Number] A WITH (NOLOCK) WHERE 1=1 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        //     if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        //     if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        //     if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        //     if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        //     if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        //     str1 += ` GROUP BY A.[Item No_] ${typegroupby.replaceAll(".","A.")
        //         //,A.[Lot No_],A.[Variant Code],A.[Expiration Date]
        //     }`;
        // }

        ///-- inner join [Item Journal Line Lot No_] B WITH (NOLOCK) on A.[Document No_]=B.[Document No_] and A.[Line No_]=B.[Line No_]
        str1 += `
        SELECT T.[Item No_],SUM(T.[Valued Quantity]) [Order Quantity],0 as [Stock]  ${typegroupby.replaceAll(".","T.")}`;//,T.[Lot No_],T.[Variant Code],T.[Expiration Date]
        str1 += ` FROM (
         SELECT A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],A.[Lot No_],A.[Expiration Date],A.[Quantity],
         A.[Valued Quantity],A.[Document No_],1 [DocumentType]
         FROM [vw_ItemJournalLine_Summary] A      
         WHERE A.[Document Type] = 1 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 1) {
            if (docno.toString().length > 0) { str1 += "AND A.[Document No_] NOT IN (N'" + docno.toString() + "') "; }//AND B.[Document No_] NOT IN (N'" + docno.toString() + "')
            if (parseInt(rowid) > 0) { str1 += " AND A.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
         UNION ALL 
         SELECT A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],A.[Lot No_],A.[Expiration Date],A.Quantity,
         A.[Valued Quantity],A.[Document No_],3 [DocumentType]
         FROM [vw_ItemJournalLine_Summary] A
         WHERE A.[Document Type] = 3 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""} `;//AND A.[No_] NOT IN (SELECT [Originally Ordered No_] FROM [Item Journal Header] WITH (NOLOCK) GROUP BY [Originally Ordered No_])
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 1) {
            if (docno.toString().length > 0) { str1 += " AND A.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND A.[RowID] NOT IN (" + rowid + ")"; }
        }  
        //Phiếu chuyển kho sản xuất   
        str1 += `
         UNION ALL 
         SELECT A.[Item No_],A.[Variant Code],A.[Qty_ per Unit of Measure],A.[Location Code],A.[Source Code],A.[Responsibility Center],A.[Lot No_],A.[Expiration Date],A.Quantity,
         A.[Valued Quantity],A.[Document No_],5 [DocumentType]
         FROM [vw_ItemJournalLine_Summary] A
         WHERE A.[Document Type] = 5 ${ilnItem.toString()!==""?" AND A.[Item No_] = N'"+ilnItem.toString()+"'":""}
         `;//AND A.[No_] NOT IN (SELECT [Originally Ordered No_] FROM [Item Journal Header] WITH (NOLOCK) GROUP BY [Originally Ordered No_])
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "A.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "A.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 1) {
            if (docno.toString().length > 0) { str1 += " AND A.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND A.[RowID] NOT IN (" + rowid + ")"; }
        }        
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],B.[Source Code],B.[Responsibility Center],B.[Lot No_],B.[Expiration Date],
         B.[Quantity],B.[Valued Quantity],B.[Document No_],111 [DocumentType]
         FROM [vw_SalesOrder_Unshipped] B
        WHERE B.Quantity >0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 2) {
            if (docno.toString().length > 0) { str1 += " B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
          SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], 
         B.[Location Code],B.[Source Code],B.[Responsibility Center],B.[Lot No_],B.[Expiration Date],B.Quantity, 
         B.[Valued Quantity],B.[Document No_],B.[DocumentType]
         FROM [vw_TransferPlanning_Remain] B 
         WHERE B.Quantity > 0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'${ilnItem.toString()}'":""} `;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 3) {
            if (docno.toString().length > 0) { str1 += " AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], 
         B.[Location Code],B.[Source Code],B.[Responsibility Center],B.[Lot No_],B.[Expiration Date],B.Quantity, 
         B.[Valued Quantity],B.[Document No_],51 [DocumentType]
         FROM [vw_TransferPlanning_Remain_Type1] B WHERE B.Quantity > 0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""} `;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 3) {
            if (docno.toString().length > 0) { str1 += " AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure], 
         B.[Location Code],B.[Source Code],B.[Responsibility Center],B.[Lot No_],B.[Expiration Date],B.Quantity, 
         B.[Valued Quantity],B.[Document No_],52 [DocumentType]
         FROM [vw_TransferOrder_Remain] B WHERE B.Quantity > 0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 4) {
            if (docno.toString().length > 0) { str1 += " B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += ` 
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],B.[Source Code],B.[Responsibility Center],B.[Lot No_],B.[Expiration Date],
         B.Quantity, B.[Valued Quantity],B.[Document No_],53 [DocumentType]
         FROM [vw_PurchaseReturnRequireShipping_Remain] B WHERE B.Quantity > 0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""}`;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 5) {
            if (docno.toString().length > 0) { str1 += " AND B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += `
        UNION ALL 
         SELECT B.[Item No_],B.[Variant Code],B.[Qty_ per Unit of Measure],B.[Location Code],B.[Source Code],B.[Responsibility Center],B.[Lot No_],B.[Expiration Date],
         B.Quantity, B.[Valued Quantity],B.[Document No_],54 [DocumentType]
         FROM [vw_PurchaseReturnOrder_Remain] B
         WHERE  B.Quantity > 0 ${ilnItem.toString()!==""?" AND B.[Item No_] = N'"+ilnItem.toString()+"'":""}  
         AND B.[Document No_] NOT IN ( SELECT [Applies-to Doc_ No_] FROM [Purchase Return Require Shipping Header]) `;
        if (ilnSrcC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Source Code]", ilnSrcC.toString(), 0); }
        if (ilnResC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Responsibility Center]", ilnResC.toString(), 0); }
        if (ilnLocC.toString().length > 0) { str1 += AccessData.CheckRangeLike(" AND ", "B.[Location Code]", ilnLocC.toString(), 0); }        
        if (ilnLot!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Lot No_]", ilnLot.toString(), 0); }
        if (ilnVarC!=="-1") { str1 += AccessData.CheckRangeLike(" AND ", "B.[Variant Code]", ilnVarC.toString(), 0); }
        if (type === 6) {
            if (docno.toString().length > 0) { str1 += " B.[Document No_] NOT IN (N'" + docno.toString() + "')"; }
            if (parseInt(rowid) > 0) { str1 += " AND B.[RowID] NOT IN (" + rowid + ")"; }
        }
        str1 += `)T
         GROUP BY T.[Item No_] ${typegroupby.replaceAll(".","T.")}`
         
        // ,T.[Lot No_],T.[Variant Code],T.[Expiration Date] 

        str1 += `) F ${checkExpDate} GROUP BY F.[Item No_]  ${typegroupby.replaceAll(".","F.")}`; //checkExpDate = WHERE 1=1 CONVERT(date,F.[Expiration Date]) > GETDATE()
        //str1 += `,F.[Lot No_],F.[Variant Code],CONVERT(date,F.[Expiration Date]) `;   

        if(checkHaving===1){
            str1 += ` HAVING SUM(F.[Stock]) - SUM(F.[Order Quantity]) > 0 `; 
        }    
        if(typeresult===0){    
            let h1 = await AccessData.GetDataTable(idsql,pwsql,str1);      
            if(h1){
                //result = h1.value[0]; 
                result.value.push(h1.value[0]);
            }
        }
        if(typeresult===1){result=str1;}    
        return result;
    }
    static APIItemTransferPosting = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let s = "ItemTransferPosting";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";    
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIIVApprovePostingMFG = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let s = "IVApprovePostingMFG";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIItemAdjustmentPosting = async (idsql, pwsql, docno,headertable,loginid) => {
        let result = ({ value: [] });
        let s = "ItemAdjustmentPosting";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReleaseSalesReceipt = async (idsql, pwsql,docno,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReleaseSalesReceipt";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIFAPeriodCreate = async (idsql, pwsql,startingdate,numberp,dur,loginid) => {
        let result = ({ value: [] });
        let s = "FAPeriodCreate";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<startingdate>" + startingdate + "</startingdate>";
        xmls += "<numberp>" + numberp + "</numberp>";
        xmls += "<dur>" + dur + "</dur>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISalesReceiptPost = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SalesReceiptPost";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIPurchasePaymentPost = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "PurchasePaymentPost";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReleasePurchasePayment = async (idsql, pwsql,docno,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReleasePurchasePayment";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            // let str = response.data;
            // var nStart = str.indexOf(s3 + '"T"'+s4);
            // if (nStart > 0) {
            //     result.value.push(["success"]);
            // } else {           
            //     nStart = str.indexOf(s3);
            //     var nEnd = str.indexOf(s4);
            //     let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
            //     result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            // }
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    // static APIGenJournalPostingHeader = async (idsql, pwsql,docno,Headertable,loginid) => {
    //     let result = ({ value: [] });
    //     let s = "GenJournalPostingHeader";
    //     let s3 = "<" +s+"Result>";
    //     let s4 = "</" +s+"Result>";     
    //     let xmls = "";
    //     xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
    //     xmls += "<soap:Body>";
    //     xmls += "<"+s+" xmlns='http://tempuri.org/'>";
    //     xmls += "<idsql>" + idsql + "</idsql>";
    //     xmls += "<pwsql>" + pwsql + "</pwsql>";
    //     xmls += "<docno>" + docno + "</docno>";
    //     xmls += "<Headertable>" + Headertable + "</Headertable>";
    //     xmls += "<loginid>" + loginid + "</loginid>";
    //     xmls += "</"+s+">";
    //     xmls += "</soap:Body>";
    //     xmls += "</soap:Envelope>";
    //     await axios.post(this.getURLAPI() + s,
    //         xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
    //     ).then((response) => {
    //         let str = response.data;
    //         var nStart = str.indexOf(s3 + '"T"'+s4);
    //         if (nStart > 0) {
    //             result.value.push(["success"]);
    //         } else {           
    //             nStart = str.indexOf(s3);
    //             var nEnd = str.indexOf(s4);
    //             let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
    //             result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
    //         }
    //     }).catch(function (error) { console.log(error); }).then(function () { }
    //     );
    //     return result;
    // }
    static APIApproveGenJournalHeader = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ value: [] });
        let s = "ApproveGenJournalHeader";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISalesInvoicePost = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ value: [] });
        let s = "SalesInvoicePost";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISalesCreditMemoPost = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ value: [] });
        let s = "SalesCreditMemoPost";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }    
    static APIIVTransactionPostingLotNoNotOrder = async (idsql, pwsql,docno,DocumentType,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "IVTransactionPostingLotNoNotOrder";//IVTransactionPostingLotNoNotOrderResult
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";
        let paramstr = "";
        paramstr += "<id>" + idsql + "</id>";
        paramstr += "<pw>" + pwsql + "</pw>";
        paramstr += "<docno>" + docno + "</docno>";
        paramstr += "<LoginID>" + loginid + "</LoginID>";
        paramstr += "<TypeOrder>" + DocumentType + "</TypeOrder>";

        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetGenGLAccount = async (idsql, pwsql, No,TableID,Doctype=0,Location="",PostingGroupCode="",ReasonCode="") => {
        let result = ({ value: [] });
        let s = "GetGenGLAccount";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<" + s + " xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<No>" + No + "</No>";
        xmls += "<TableID>" + TableID + "</TableID>";
        xmls += "<Doctype>" + Doctype + "</Doctype>";
        xmls += "<location>" + Location + "</location>";
        xmls += "<PostingGroupCode>" + PostingGroupCode + "</PostingGroupCode>";
        xmls += "<ReasonCode>" + ReasonCode + "</ReasonCode>";
        xmls += "</" + s + ">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    if(obj.data && obj.data !== null){
                        if (obj.data.Table&& obj.data.Table !== null) {
                            let tb = obj.data.Table[0];
                            let error = obj.error;
                            if (error !== null) {
                                console.log(error);
                            } else {
                                result.value.push(tb);
                            }
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIApproveGenJournal = async (idsql, pwsql, DocNo,Loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ApproveGenJournal";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><DocNo>${DocNo}</DocNo><LoginId>${Loginid}</LoginId>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenGenJournal = async (idsql, pwsql, DocNo,Loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenGenJournal";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><DocNo>${DocNo}</DocNo><LoginId>${Loginid}</LoginId>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetxlmsAPI = (APINamee, paramstr) => {
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+APINamee+" xmlns='http://tempuri.org/'>";
        xmls += paramstr
        xmls += "</"+APINamee+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        return xmls;
    }
    static APIGenJournalPostingHeader = async (idsql, pwsql,DocNo,Headertable,Loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "GenJournalPostingHeader";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><docno>${DocNo}</docno><Headertable>${Headertable}</Headertable><loginid>${Loginid}</loginid>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                    // if(obj.data && obj.data !== null){
                    //     if (obj.data.Table && obj.data.Table !== null) {
                    //         //let tb = obj.data.Table[0];
                    //         let error = obj.error;
                    //         if (error !== null) {
                    //             result.code.push(error.code);
                    //             result.message.push(error.message);
                    //         }
                    //     }
                    // }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }    
    static APICalculatingCampaignSalesOrderERP = async (idsql, pwsql,type,docno,loginid) => {
        let result = ({ value: [] });
        let s = "CalculatingCampaignSalesOrderERP";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<id>" + idsql + "</id>";
        xmls += "<pw>" + pwsql + "</pw>";
        xmls += "<Type>" + type + "</Type>";
        xmls += "<DocNo>" + docno + "</DocNo>";
        xmls += "<LoginID>" + loginid + "</LoginID>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            let str = response.data;
            var nStart = str.indexOf(s3 + '"T"'+s4);
            if (nStart > 0) {
                result.value.push(["success"]);
            } else {           
                nStart = str.indexOf(s3);
                var nEnd = str.indexOf(s4);
                let arr = str.substring(nStart + parseInt(s3.length) + 1, nEnd-1);
                result.value.push([arr.toString().replaceAll(".newline",".\r\n")]);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitSO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitSO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitSOETC = async (idsql,pwsql, Document_No,JobNo,CustomerNo,LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitSOETC";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><JobNo>${JobNo}</JobNo><CustomerNo>${CustomerNo}</CustomerNo><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenSO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenSO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenSOETC = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenSOETC";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISOUpdateShipmentRequest = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SOUpdateShipmentRequest";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISOShipmentCreateDocument = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SOShipmentCreateDocument";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitPO = async (idsql,pwsql, Document_No,Type, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitPO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><Type>${Type}</Type><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenPO = async (idsql,pwsql, Document_No,Type, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenPO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><Type>${Type}</Type><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIRequireReceivePO = async (idsql,pwsql, Document_No,Type,Location_Code,Cross_Reference_No,Description,Posting_Date,JsonData,LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "RequireReceivePO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><Type>${Type}</Type><Location_Code>${Location_Code}</Location_Code><Cross_Reference_No>${Cross_Reference_No}</Cross_Reference_No><Description>${Description}</Description><Posting_Date>${Posting_Date}</Posting_Date><JsonData>${JsonData}</JsonData><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static GetPuschaseSetup = async (idsql, pwsql, optw) => {
        let result = ({ value: [] });
        let strSQL = `SELECT TOP 1 a.[Primary Key] PrimaryKey,a.[Discount Posting] DiscountPosting,a.[Receipt on Invoice] ReceiptonInvoice,a.[Invoice Rounding] InvoiceRounding,a.[Ext_ Doc_ No_ Mandatory] ExtDocNoMandatory,a.[Calc_ Inv_ Discount] CalcInvDiscount,a.[Appln_ between Currencies] ApplnbetweenCurrencies,a.[Allow VAT Difference] AllowVATDifference,a.[Return Shipment on Credit Memo] ReturnShipmentonCreditMemo,a.[Exact Cost Reversing Mandatory] ExactCostReversingMandatory,a.[GL Posting] GLPosting,a.[Receipt On Vendor Ledger] ReceiptOnVendorLedger,a.[Quantity Tolerant Percent] QuantityTolerantPercent,a.[Unrealized VAT Import] UnrealizedVATImport,a.[Post CIF Cost] PostCIFCost,a.[RowID] RowID,a.[Rows per Invoice] RowsperInvoice,a.[Source Code] SourceCode
                        FROM [Purchases Payables Setup] a`;        
        let h = await this.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];               
            result.value.push(list);
        }
        return result;
    }
    static APICopyPurchaseOrder2ItemJournal = async (idsql,pwsql, Document_No,Cross_Reference_No,LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CopyPurchaseOrder2ItemJournal";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><Cross_Reference_No>${Cross_Reference_No}</Cross_Reference_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICopyPurchaseOrder2PurchaseInvoice = async (idsql,pwsql,Document_No,Vendor_No,External_Document_No,Description,Posting_Date,Document_Date,JsonData,LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CopyPurchaseOrder2PurchaseInvoice";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><Vendor_No>${Vendor_No}</Vendor_No><External_Document_No>${External_Document_No}</External_Document_No><Description>${Description}</Description><Posting_Date>${Posting_Date}</Posting_Date><Document_Date>${Document_Date}</Document_Date><JsonData>${JsonData}</JsonData><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitQO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitQO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenQO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenQO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIMakeSalesInvoice = async (idsql,pwsql, DocumentNo, ExternalDocumentNo, BilltoCustomerNo, PostingDate, DocumentDate, JsonData, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "MakeSalesInvoice";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";  
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><DocumentNo>${DocumentNo}</DocumentNo><ExternalDocumentNo>${ExternalDocumentNo}</ExternalDocumentNo><BilltoCustomerNo>${BilltoCustomerNo}</BilltoCustomerNo><PostingDate>${PostingDate}</PostingDate><DocumentDate>${DocumentDate}</DocumentDate><JsonData>${JsonData}</JsonData><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitSalesInvoice = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "SubmitSalesInvoice";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenSalesInvoice = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "ReOpenSalesInvoice";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIDeleteSalesInvoice = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "DeleteSalesInvoice";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitTO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitTO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenTO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenTO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIApproveTO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ApproveTO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIGenerateTransferOrder = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "GenerateTransferOrder";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitTRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitTRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenTRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenTRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APITransferOrderReceipt = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "TransferOrderReceipt";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APITransferOrderShipment = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "TransferOrderShipment";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APITransferRequireShipment = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "TransferRequireShipment";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APITransferRequireShipmentReturn = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "TransferRequireShipmentReturn";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIMakePurchaseReturnOrder = async (idsql, pwsql, Vendor_No,AppliestoDoc_No,ExternalDocNo,Description,PostingDate,DocumentDate,SourceCode,ResponsibilityCenter,LocationCode,EmployeeNo, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "MakePurchaseReturnOrder";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Vendor_No>${Vendor_No}</Vendor_No><AppliestoDoc_No>${AppliestoDoc_No}</AppliestoDoc_No><ExternalDocNo>${ExternalDocNo}</ExternalDocNo><Description>${Description}</Description><PostingDate>${PostingDate}</PostingDate><DocumentDate>${DocumentDate}</DocumentDate><SourceCode>${SourceCode}</SourceCode><ResponsibilityCenter>${ResponsibilityCenter}</ResponsibilityCenter><LocationCode>${LocationCode}</LocationCode><EmployeeNo>${EmployeeNo}</EmployeeNo><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitPRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitPRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenPRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenPRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIRequireShipmentPRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "RequireShipmentPRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICopyPurchaseReturnOrder2ItemJournal = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CopyPurchaseReturnOrder2ItemJournal";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICopyPurchaseReturnOrder2Invoice = async (idsql,pwsql,Document_No,Vendor_No,External_Document_No,Description,Posting_Date,Document_Date,JsonData,LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CopyPurchaseReturnOrder2Invoice";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><Vendor_No>${Vendor_No}</Vendor_No><External_Document_No>${External_Document_No}</External_Document_No><Description>${Description}</Description><Posting_Date>${Posting_Date}</Posting_Date><Document_Date>${Document_Date}</Document_Date><JsonData>${JsonData}</JsonData><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }    
    static APIPurchaseInvoicePost101 = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "PurchaseInvoicePost101";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIPurchaseCreditMemoPost = async (idsql, pwsql,docno,Headertable,loginid) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "PurchaseCreditMemoPost";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let xmls = "";
        xmls += "<soap:Envelope xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xmlns:xsd='http://www.w3.org/2001/XMLSchema' xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'>";
        xmls += "<soap:Body>";
        xmls += "<"+s+" xmlns='http://tempuri.org/'>";
        xmls += "<idsql>" + idsql + "</idsql>";
        xmls += "<pwsql>" + pwsql + "</pwsql>";
        xmls += "<docno>" + docno + "</docno>";
        xmls += "<Headertable>" + Headertable + "</Headertable>";
        xmls += "<loginid>" + loginid + "</loginid>";
        xmls += "</"+s+">";
        xmls += "</soap:Body>";
        xmls += "</soap:Envelope>";
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitPI = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitPI";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenPI = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenPI";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIMakeSalesReturnOrder = async (idsql, pwsql, Customer_No,AppliestoDoc_No,ExternalDocNo,Description,PostingDate,DocumentDate,SourceCode,ResponsibilityCenter,LocationCode,EmployeeNo, LoginID,TypeOrder) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "MakeSalesReturnOrder";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Customer_No>${Customer_No}</Customer_No><AppliestoDoc_No>${AppliestoDoc_No}</AppliestoDoc_No><ExternalDocNo>${ExternalDocNo}</ExternalDocNo><Description>${Description}</Description><PostingDate>${PostingDate}</PostingDate><DocumentDate>${DocumentDate}</DocumentDate><SourceCode>${SourceCode}</SourceCode><ResponsibilityCenter>${ResponsibilityCenter}</ResponsibilityCenter><LocationCode>${LocationCode}</LocationCode><EmployeeNo>${EmployeeNo}</EmployeeNo><LoginID>${LoginID}</LoginID><TypeOrder>${TypeOrder}</TypeOrder>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitSRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitSRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenSRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenSRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIRequireReceiptSRO = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "RequireReceiptSRO";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISROReceiptCreateDocument = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SROReceiptCreateDocument";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIMakeSalesCreditMemoInvoice = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "MakeSalesCreditMemoInvoice";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISalesBarcodeReturnPost = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "SalesBarcodeReturnPost";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIDMSCreate2SO = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "DMSCreate2SO";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APISubmitMasterKPIs = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "SubmitMasterKPIs";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIReOpenMasterKPIs = async (idsql,pwsql, Document_No, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "ReOpenMasterKPIs";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);//JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICQMBusResultReset = async (idsql,pwsql, From_Date, PostingDate, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CQMBusResultReset";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><From_Date>${From_Date}</From_Date><PostingDate>${PostingDate}</PostingDate><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICQMBusResult = async (idsql,pwsql, From_Date, PostingDate, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CQMBusResult";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><From_Date>${From_Date}</From_Date><PostingDate>${PostingDate}</PostingDate><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APICQMPostBusResult = async (idsql,pwsql, From_Date, PostingDate, LoginID) => {
        let result = ({ code:[],message:[],data:[] });
        let s = "CQMPostBusResult";
        let s3 = "<" +s+"Result>";
        let s4 = "</" +s+"Result>";     
        let paramstr =`<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><From_Date>${From_Date}</From_Date><PostingDate>${PostingDate}</PostingDate><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s,paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if(nStart > -1 && nEnd >0){
                let arr = str.substring(nStart +parseInt(s3.length), nEnd);
                let obj =JSON.parse(arr);
                if(obj){
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline",".\r\n"));
                    }else if (obj.data && obj.data !== null){
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline",".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static ListAccountTypeItemAllocationJournal = [{ value: 0, label: "Tài khoản kế toán" }, { value: 1, label: "Ngân quỹ" }, { value: 2, label: "Khách hàng" },
    { value: 3, label: "Nhà cung cấp" }, { value: 5, label: "Nhân viên" }];
    static ListAllocationType = [{ value: 0, label: "Theo số lượng" }, { value: 1, label: "Theo giá trị" }];
    static APIAllocationItemCharged2GL = async (idsql, pwsql, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "AllocationItemCharged2GL";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIBatchApprovePostingItem = async (idsql, pwsql,Headertable, Linetable, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "BatchApprovePostingItem";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Headertable>${Headertable}</Headertable><Linetable>${Linetable}</Linetable><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    static APIBatchJournalPostingItem = async (idsql, pwsql,Headertable, Linetable, Document_No, LoginID) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "BatchJournalPostingItem";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<idsql>${idsql}</idsql><pwsql>${pwsql}</pwsql><Headertable>${Headertable}</Headertable><Linetable>${Linetable}</Linetable><Document_No>${Document_No}</Document_No><LoginID>${LoginID}</LoginID>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    
    static APIExcuteStored = async (idsql, pwsql, StoredName,Params, opt) => {
        let result = ({ code: [], message: [], data: [] });
        let s = "ExcuteStored";
        let s3 = "<" + s + "Result>";
        let s4 = "</" + s + "Result>";
        let paramstr = `<id>${idsql}</id><pw>${pwsql}</pw><StoredName>${StoredName}</StoredName><Params>${Params}</Params><opt>${opt}</opt>`;
        let xmls = this.GetxlmsAPI(s, paramstr);
        await axios.post(this.getURLAPI() + s,
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(s3);
            var nEnd = str.indexOf(s4);
            if (nStart > -1 && nEnd > 0) {
                let arr = str.substring(nStart + parseInt(s3.length), nEnd);
                let obj = JSON.parse(arr);//JSON.parse(arr);
                if (obj) {
                    let error = obj.error;
                    if (error !== null) {
                        result.code.push(error.code);
                        result.message.push(error.message.replaceAll(".newline", ".\r\n"));
                    } else if (obj.data && obj.data !== null) {
                        if (obj.data.code && obj.data.code !== null) {
                            result.code.push(obj.data.code);
                            result.message.push(obj.data.message.replaceAll(".newline", ".\r\n"));
                        }
                        else if(obj.data.Table){
                            result.code.push(100);
                            result.message.push("");
                            result.data.push(obj.data.Table);
                        }
                    }
                }
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }

}


export default AccessData;