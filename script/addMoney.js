document.getElementById("add-money-btn").addEventListener("click",function(){
    
    // 1- bank accpunt 
    const bankAccount = getValueFromInput("add-money-bank");
    if(bankAccount === "Select a Bank"){
        alert("Please Select a Bank!");
        return;
    }

    // 2- get Bank account number
    const accno = getValueFromInput("add-money-number");
    if(accno.length != 11){
        alert("Invalid Account NUmber!");
        return;
    }

    //3- get amount
    const amount = getValueFromInput("add-money-amount");
    const currentBalance = getBalance();
    const newBalance = currentBalance + Number(amount);
   
    const pin = getValueFromInput("add-money-pin");
    if(pin === "1234"){
        alert(`Add Money Successfull from 
            ${bankAccount} at ${new Date()}`);
        setBalance(newBalance)
    }
    else{
        alert("Invalid Pin!");
        return;
    }

})