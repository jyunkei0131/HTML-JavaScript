let items=[];
function save(){
 document.cookie="data="+encodeURIComponent(JSON.stringify(items));
}
function load(){
 let c=document.cookie.split(";").find(
  x=>x.trim().startsWith("data=")
 );
 if(c) items=JSON.parse(
  decodeURIComponent(c.split("=")[1])
 );
}
function add(){
 let t=document.getElementById("txt");
 if(!t.value.trim()) return;
 items.push({
  name:t.value,
  checked:false
 });
 t.value="";
 save();
 show();
}
function del(i){
 items.splice(i,1);
 save();
 show();
}
function toggle(i){
 items[i].checked=!items[i].checked;
 save();
 show();
}
function show(){
 let list=document.getElementById("list");
 list.innerHTML="";
 items.forEach((item,i)=>{
  let div=document.createElement("div");
  div.className="item";
  let cb=document.createElement("input");
  cb.type="checkbox";
  cb.checked=item.checked;
  cb.onclick=()=>toggle(i);
  let span=document.createElement("span");
  span.textContent=" "+item.name+" ";
  if(item.checked)
   span.style.textDecoration="line-through";
  let btn=document.createElement("button");
  btn.textContent="削除";
  btn.onclick=()=>del(i);
  div.append(cb,span,btn);
  list.appendChild(div);
 });
 let done=items.filter(x=>x.checked).length;
 let rate=items.length?
  Math.round(done/items.length*100):0;
 document.getElementById("rate").textContent=
  rate+"%";
 document.getElementById("prog").style.width=
  rate+"%";
}
window.onload=()=>{
 load();
 show();
};