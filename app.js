const a = document.querySelectorAll(".childdiv");
console.log(a);
a.forEach((items)=>{
    items.addEventListener("click", (e)=>{
           console.log(e);
           console.log(e.target);
           console.log(e.target.parentNode.id)
           if(e.target.parentNode.id == "one"){
                    alert(` you clicked on ${e.target.tagName}`);
                    
                    let answer = prompt("Type 'yes' to know more :");
                    if(answer && answer.toLowerCase() === "yes") 
                        {
                    // Redirect to new page
                    window.location.href = "https://demonslayer-anime.com/";
                       }
                    else if(answer  != "yes" || answer.toLowerCase() != "yes")
                   {
                    console.log("ah! that's all for u..")
                    alert("okay that's all for u.")
                   }
           }
           else if(e.target.parentNode.id == "two"){
                    alert(` you clicked on ${e.target.tagName}`);
                    
                    let answer = prompt("Type 'yes' to know more :");
                    if(answer && answer.toLowerCase() === "yes") 
                        {
                    // Redirect to new page
                    window.location.href = "https://sololeveling.netmarble.com/en";
                       }
                    else if(answer  != "yes" || answer.toLowerCase() != "yes")
                   {
                    console.log("ah! that's all for u..")
                    alert("okay that's all for u.")
                   }
           }
           else if(e.target.parentNode.id == "three"){
                    alert(` you clicked on ${e.target.tagName}`);
                    
                    let answer = prompt("Type 'yes' to know more :");
                    if(answer && answer.toLowerCase() === "yes") 
                        {
                    // Redirect to new page
                    window.location.href = "https://www.koeitecmoamerica.com/attackontitan/";
                       }
                    else if(answer  != "yes" || answer.toLowerCase() != "yes")
                   {
                    console.log("ah! that's all for u..")
                    alert("okay that's all for u.")
                   }
           }
           else if(e.target.parentNode.id == "four"){
                    alert(` you clicked on ${e.target.tagName}`);
                    
                    let answer = prompt("Type 'yes' to know more :");
                    if(answer && answer.toLowerCase() === "yes") 
                        {
                    // Redirect to new page
                    window.location.href = "https://naruto-official.com/en";
                       }
                    else if(answer  != "yes" || answer.toLowerCase() != "yes")
                   {
                    console.log("ah! that's all for u..")
                    alert("okay that's all for u.")
                   }
           }
           else if(e.target.parentNode.id == "five"){
                    alert(` you clicked on ${e.target.tagName}`);
                    
                    let answer = prompt("Type 'yes' to know more :");
                    if(answer && answer.toLowerCase() === "yes") 
                        {
                    // Redirect to new page
                    window.location.href = "https://tokyoghoul-anime10th.jp/exposition/en/";
                       }
                    else if(answer  != "yes" || answer.toLowerCase() != "yes")
                   {
                    console.log("ah! that's all for u..")
                    alert("okay that's all for u.")
                   }
           }
           else if(e.target.parentNode.id == "six"){
                    alert(` you clicked on ${e.target.tagName}`);
                    
                    let answer = prompt("Type 'yes' to know more :");
                    if(answer && answer.toLowerCase() === "yes") 
                        {
                    // Redirect to new page
                    window.location.href = "https://one-piece.com/index.html";
                       }
                    else if(answer  != "yes" || answer.toLowerCase() != "yes")
                   {
                    console.log("ah! that's all for u..")
                    alert("okay that's all for u.")
                   }
           }
           
    
           

    
    }, false)
})

