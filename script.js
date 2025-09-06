const moon = document.getElementById("moon");
const body = document.body;

moon.addEventListener("click",event=>{
    body.classList.toggle("dark");
    if(body.classList.contains("dark")){ //we used toggle to switch between classes 
        moon.textContent ="🌙";
    }
    else{
        moon.textContent= "☀️";
    }
})



const sections = document.querySelectorAll('.section'); // we need them later 

const observer = new IntersectionObserver(entries => { // we create an observer to observe what enter and close from the current page 
  entries.forEach(entry => { //entries is paramaters the browser give it to us it's like the all info about ur page "entries = قائمة فيها 3 عناصر (كل واحد يمثل سيكشن)"
    if (entry.isIntersecting) { // "isIntresecting" resault ta3ha "true" or flase" bah tgolak ida rah section bayen wela ida raho hidden
      entry.target.classList.add('active');
    } else {
      entry.target.classList.remove('active'); // باش كي تخرج يرجع fade out
    }
  });
}, { threshold: 0.3 }); // يبان كي يكون 30% من السيكشن ظاهر

sections.forEach(section => {// hadi kon madirhach 7aja matemchilak cause rak 5demt observer but ma meditloch target ta3o li howa all sections 
  observer.observe(section); // forEach هي دالة (method) تستعمل مع الـ arrays (المصفوفات) في JavaScript باش ندورو (نمرّو) على كامل العناصر اللي فيها وحدة بوحدة ونديرولهم أوامر.
});
