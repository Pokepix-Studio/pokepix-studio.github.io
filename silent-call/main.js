'use strict';
const $ = selector => document.querySelector(selector);
const files = [
 ['The Glass Conservatory','Nhà kính thủy tinh','A perfume launch ends in a locked greenhouse.','Một buổi ra mắt nước hoa kết thúc trong nhà kính khóa kín.'],
 ['Midnight Manifest','Vận đơn lúc nửa đêm','A reporter boards a sleeper train. Only his phone arrives.','Một nhà báo lên tàu đêm. Chỉ chiếc điện thoại đến đích.'],
 ['The Silent Auction','Phiên đấu giá im lặng','A disputed painting and a fatal cup of tea.','Một bức tranh bị nghi làm giả và một tách trà chết người.'],
 ['Dead Drop at Pier 9','Điểm hẹn cầu cảng số 9','A broken railing hides a second crime.','Lan can bị cắt đứt che giấu một tội ác khác.'],
 ['Dead Air','Sóng im lặng','A radio host answers a call after her death.','Một phát thanh viên trả lời cuộc gọi sau khi qua đời.'],
 ['The White Line','Vệt trắng','The beacon moves uphill. Her phone stays behind.','Tín hiệu cứu hộ di chuyển lên núi. Điện thoại cô vẫn ở trạm.'],
 ['Paper Lanterns','Đèn giấy','One portrait, two insurance policies and a fire.','Một bức chân dung, hai hợp đồng bảo hiểm và một vụ cháy.'],
 ['False Orbit','Quỹ đạo giả','A prize-winning photo shows an impossible sky.','Bầu trời trong bức ảnh đoạt giải có điểm vô lý.'],
 ['The Dry Bell','Chuông cạn','A diver drowns, but his suit holds no seawater.','Một thợ lặn chết đuối nhưng bộ đồ không có nước biển.'],
 ['Second Curtain','Sau màn nhung','The same actor bows on two different stages.','Một diễn viên cúi chào trên hai sân khấu khác nhau.']
];
let vi = false;
const tr = (a,b) => vi ? b : a;
const panel = $('dialog');
const content = $('#content');
function localize(){
 document.documentElement.lang=tr('en','vi');

 $('#lang').textContent=tr('VI','EN');
 document.querySelectorAll('footer a[data-page],footer a[href$=".html"]').forEach(a=>{
   a.dataset.page ??= a.getAttribute('href');
   a.href=a.dataset.page+tr('','?lang=vi');
 });
 document.querySelectorAll('[data-vi]').forEach(el=>{
   el.dataset.en ??= el.textContent;
   el.textContent=tr(el.dataset.en,el.dataset.vi);
 });
 $('.tape').textContent=tr('  ◆   SILENT CALL   //   EVIDENCE   ◆   DO NOT CROSS  ','  ◆   SILENT CALL   //   VẬT CHỨNG   ◆   KHÔNG PHẬN SỰ MIỄN VÀO  ').repeat(12);
 $('#files').innerHTML=files.map(([en,vn,desc,moTa],index)=>{
   const id=String(index+1).padStart(2,'0');
   return '<article class="file"><img loading="lazy" alt="" src="assets/case'+id+'_hero.jpg"><small>SC—'+id+(index?'':' / '+tr('FREE','MIỄN PHÍ'))+'</small><h3>'+tr(en,vn)+'</h3><p>'+tr(desc,moTa)+'</p></article>';
 }).join('');
}
$('#lang').onclick=()=>{vi=!vi;localize()};
localize();
function slide(dir){
 const rail=$('#files'),max=rail.scrollWidth-rail.clientWidth;
 const step=$('.file').getBoundingClientRect().width+20;
 const next=dir>0 && rail.scrollLeft>=max-2 ? 0 : dir<0 && rail.scrollLeft<2 ? max : rail.scrollLeft+dir*step;
 rail.scrollTo({left:next,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('#next').onclick=()=>slide(1);
$('#prev').onclick=()=>slide(-1);
let stage=0;
function show(){
 const tag='<div class="kicker">SC—01 / '+tr('DEMO','CHƠI THỬ')+' / '+(stage+1)+' — 3</div>';
 const heading=(en,vn)=>'<h2 id="dialogtitle" tabindex="-1">'+tr(en,vn)+'</h2>';
 const note=(en,vn)=>'<p class="box">'+tr(en,vn)+'</p>';
 const entry=(en,vn,submit,go)=>'<form><label for="answer">'+tr(en,vn)+'</label><input id="answer" type="text" maxlength="5" inputmode="numeric" autocomplete="off" placeholder="'+(stage?'HH:MM':'0 0 0 0')+'" required><div role="status"></div><button class="primary">'+tr(submit,go)+' →</button></form>';
 if(stage===0){
  content.innerHTML=tag+heading('Clara’s phone','Điện thoại Clara')+note('OCT 24 · Nocturne 09 launch party','24 THÁNG 10 · Ra mắt Nocturne 09')+
   '<p>'+tr('Nora left a note. “My sister used her perfume number, then the day of the launch.”','Nora để lại lời nhắn. “Chị tôi dùng số trên chai nước hoa, rồi đến ngày ra mắt.”')+'</p>'+
   entry('Four-digit code','Mật mã 4 chữ số','Unlock','Mở khóa');
 }else if(stage===1){
  content.innerHTML=tag+heading('The missing minutes','Khoảng trống bí ẩn')+
   '<p>'+tr('When did someone interrupt the recording? Check both records.','Ghi hình bị ngắt lúc mấy giờ? Hãy kiểm tra cả hai chứng cứ.')+'</p>'+
   '<details><summary>01 / GateCam</summary>'+note('Camera 01 came back online at 23:19. Exactly 14 minutes of footage are missing.','Camera 01 hoạt động trở lại lúc 23:19. Đúng 14 phút ghi hình đã biến mất.')+'</details>'+
   '<details><summary>02 / '+tr('Emergency call','Cuộc gọi khẩn cấp')+'</summary>'+note('Clara dialed 999 at 23:12, seven minutes after the feed stopped. The call lasted four seconds.','Clara gọi 999 lúc 23:12, bảy phút sau khi camera ngừng ghi hình. Cuộc gọi chỉ kéo dài bốn giây.')+'</details>'+
   entry('Start time · 24-hour clock','Giờ bắt đầu · định dạng 24 giờ','Check time','Kiểm tra');
 }else{
  content.innerHTML=tag+heading('Timeline verified','Đã khớp thời gian')+note('23:05 → 23:12 → 23:19')+
   '<p>'+tr('Clara called for help halfway through the gap. Someone had access to the camera controls. Whose badge was used? The investigation continues on iPhone.','Clara gọi cầu cứu đúng giữa khoảng trống ghi hình. Ai đó đã truy cập hệ thống camera. Thẻ của ai được sử dụng? Hãy điều tra tiếp trong bản iPhone.')+'</p>'+
   '<button class="primary" id="again">'+tr('Play again','Chơi lại')+'</button><button class="minor" id="browse">'+tr('Browse cases','Xem các vụ án')+' →</button>';
  $('#again').onclick=()=>{stage=0;show()};
  $('#browse').onclick=()=>{panel.close();location.hash='cases'};
 }
 if(stage<2) content.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const answer=$('#answer').value.trim();
   if(stage===0?answer==='0924':/^23:?05$/.test(answer)){stage++;show();return}
   $('[role=status]').textContent=stage===0?tr('Try two digits from the perfume, then two from the date.','Thử hai chữ số trên chai nước hoa, rồi hai chữ số chỉ ngày.'):tr('Count back 14 minutes from 23:19.','Lùi 14 phút từ 23:19.');
   $('#answer').select();
 };
 panel.scrollTop=0;
 $('#dialogtitle').focus({preventScroll:true});
}
document.querySelectorAll('[data-play]').forEach(btn=>btn.onclick=()=>{panel.showModal();show()});
$('.close').onclick=()=>panel.close();
