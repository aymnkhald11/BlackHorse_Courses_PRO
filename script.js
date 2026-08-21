const courses=[
{title:"Full Stack Web Development",cat:"برمجة",level:"متوسط",lessons:"42 درس",time:"18 ساعة",price:"1,499 ج.م",icon:"</>",cls:"c1",old:"1,899 ج.م"},
{title:"UI/UX Design Masterclass",cat:"تصميم",level:"مبتدئ",lessons:"28 درس",time:"12 ساعة",price:"899 ج.م",icon:"◈",cls:"c2",old:"1,199 ج.م"},
{title:"Digital Marketing Pro",cat:"تسويق",level:"متوسط",lessons:"31 درس",time:"14 ساعة",price:"999 ج.م",icon:"↗",cls:"c3",old:"1,399 ج.م"},
{title:"JavaScript Advanced",cat:"برمجة",level:"متقدم",lessons:"36 درس",time:"16 ساعة",price:"1,299 ج.م",icon:"JS",cls:"c4",old:"1,599 ج.م"},
{title:"Branding & Visual Identity",cat:"تصميم",level:"متوسط",lessons:"24 درس",time:"10 ساعات",price:"799 ج.م",icon:"✦",cls:"c5",old:"999 ج.م"},
{title:"Business & Freelancing",cat:"أعمال",level:"مبتدئ",lessons:"22 درس",time:"8 ساعات",price:"699 ج.م",icon:"♙",cls:"c6",old:"899 ج.م"}
];
const grid=document.getElementById("courseGrid");
function render(list=courses){
 grid.innerHTML=list.map((c,i)=>`<article class="course-card"><div class="course-cover ${c.cls}"><span class="course-cat">${c.cat}</span><b>${c.icon}</b><em>خصم ${Math.round((1-parseFloat(c.price)/parseFloat(c.old))*100)}%</em></div><div class="course-body"><div class="course-level">${c.level}<span>★ 4.${8+i}</span></div><h3>${c.title}</h3><p>تعلم بشكل عملي من خلال شرح منظم ومشاريع تساعدك على تطبيق المهارة.</p><div class="course-info"><span>◉ ${c.lessons}</span><span>◷ ${c.time}</span></div><div class="course-bottom"><div><del>${c.old}</del><strong>${c.price}</strong></div><a class="course-buy" href="checkout.html?course=${encodeURIComponent(c.title)}&price=${encodeURIComponent(c.price)}">شراء الكورس</a></div></div></article>`).join("");
}
render();
function filterCourses(cat,btn){document.querySelectorAll(".chip").forEach(x=>x.classList.remove("active"));btn.classList.add("active");render(cat==="الكل"?courses:courses.filter(c=>c.cat===cat))}
function searchCourses(){const q=document.getElementById("search").value.trim().toLowerCase();render(courses.filter(c=>(c.title+c.cat).toLowerCase().includes(q)))}
function toggleMenu(){document.getElementById("nav").classList.toggle("open")}
function openLogin(){document.getElementById("loginModal").classList.add("show")}
function closeLogin(){document.getElementById("loginModal").classList.remove("show")}
function demoLogin(){closeLogin();showToast("تم تسجيل الدخول بشكل تجريبي 👋")}
function showToast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}
