const t=document.getElementById('tanggal');
t.textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
let suhu=JSON.parse(localStorage.getItem('monitoringSuhu'))||[];
let hig=JSON.parse(localStorage.getItem('higiene'))||[];
document.getElementById('jumlahSuhu').textContent=suhu.length;
document.getElementById('jumlahHigiene').textContent=hig.length;
