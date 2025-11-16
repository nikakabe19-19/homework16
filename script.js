function multiply(a,b) {
    console.log(a * b);  
}
multiply(3, 4);
 function checkAge(age) {
    if (age >= 18) {
        
        console.log("შენ ხარ სრულწლოვანი");
        
    } else {console.log("შენ ხარ არასრულწლოვანი");  
    }
 }
 checkAge(18)
  function  isEvenOrOdd(num) {
    if (num % 2 === 0) {
        console.log("ლუწია");   
    } else {
        console.log("კენტია");  
    }
  }
   isEvenOrOdd (11);
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 1:
            console.log("ორშაბათი");  
            break;
            case 2:
                console.log("სამშაბათ");
                break;
                case 3:
                console.log( "ოთხშაბათი");
                break;
                case 4:
                console.log("ხუთშაბათი");
                break;
    case 5:
                console.log("პარასკევი");
                break;
                case 6:
                console.log("შაბათი");
                break;
                case 7:
                console.log("კვირა");
                break;
        default:console.log("კარგად");
        
            break;
    }
}
getDayName(10)
function compareNumbers(a,b) {
    if (a > b) {
        console.log("პირველი რიცხვი უფრო დიდია");   
    } else if (a < b){ 
        console.log("მეორე რიცხვი უფრო დიდია");
          
    }else {
        console.log("ტოლია");
        
    }
        
}
compareNumbers (10, 9);
function calculator(a, b, op) {
    switch (true) {
        case op === "+":
            console.log(a + b);
            break;
            case op === "-":
            console.log(a - b);
            break;
            case op === "*":
            console.log(a * b);
            break;
            case op === "/":
            console.log(a / b);
            break;
        default:
            console.log("არ მუშაობს");
            break;
    }
    
}
calculator (10,8, "+");
function celsiusToFahrenheit(celsius) {

     return F=celsius*9/5+32.; 
}
console.log(celsiusToFahrenheit(10));
function findMax(a, b, c) {
    if (a > b && a > c) {
        console.log("a ყველაზე დიდი რიცხვია");
          
    } else if (a < b && b > c){
        console.log("b ყველაზე დიდი რიცხვია");
    } else if ( a < b && b < c){
        console.log("c ყველაზე დიდი რიცხვია");

    }else {
        console.log("ტოლია");   
    }  
}
findMax (12, 10, 8);
function  checkSign(num) {
    if (num > 0) {
        console.log("დადებითია");
    }else if (num < 0){
        console.log("უარყოფითია");
    }
     else {
        console.log("ნულია");   
    }
}
 checkSign(9);
 function getMonthName(monthNumber) {
    switch (monthNumber) {
        case 1:
            console.log("იანვარი");
            break;
            case 2:
            console.log("თებერვალი");
            break;
            case 3:
            console.log("მარტი");
            break;
            case 4:
            console.log("აპრილი");
            break;
            case 5:
            console.log("მაისი");
            break;
            case 6:
            console.log("ივნისი");
            break;
            case 7:
            console.log("ჩემი დაბადებისდღე");
            break;
            case 8:
            console.log("აგვისტო");
            break;
            case 9:
            console.log("სექტემბერი");
            break;case 10:
            console.log("ოქტომბერი");
            break;case 11:
            console.log("ნოემბერი");
            break;case 12:
            console.log("დეკემბერი");
            break;
        default:
            console.log("არ  გვაქ ეგეთი თვე");
            break;
    }
 }
 getMonthName(7);
  function multiplyIfGreaterThanFive(numb) {
    if (numb > 5) {
        return numb * 10;
        
    } else {
        return "რიცხვი მცირეა"
        
    }
    
  }
console.log(multiplyIfGreaterThanFive(8));
function getSeason(seasonNumber) {
    switch (seasonNumber) {
        case 1:
            console.log("გაზაფხული");
            break;
             case 2:
            console.log("ზაფხული");
            break;
             case 3:
            console.log("შემოდგომა");
            break;
             case 4:
            console.log("ზამთარი");
            break;
    
        default:
            console.log("დანარჩენ შემთხვევაში თქვენ მოიფიქრეთ თვის დასახელება");
            break;
    }
    
}
getSeason(1);
function switchCalculator(a, b, op) {
    switch (true) {
        case  op ==="+":
            console.log(a + b);
            
            break;
             case op === "-":
                 console.log(a - b);
            break;
             case op === "*":
                 console.log(a * b);
            break;
             case  op ==="/":
                 console.log(a / b);
            break;
    
        default:console.log("aba he ");
        
            break;
    }
    
}
switchCalculator(5, 7,  "/");
function positiveSum(a, b) {
    if (a > 0 && b > 0) {
        console.log("a + b ");  
    } 
    else {
        console.log("მინიმუმ ერთი რიცხვი უარყოფითია");  
    }  
}
positiveSum(10,5);










