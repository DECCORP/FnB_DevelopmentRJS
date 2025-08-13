 const FormatDocumentNumber = ({sTemplate, sNumber}) => {
  for(let i = 1; i = sTemplate.length-sNumber.length; i++) {
    sNumber='0'+sNumber
  }
   return sNumber 
  }

export default FormatDocumentNumber;