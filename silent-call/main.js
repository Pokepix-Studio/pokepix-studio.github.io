'use strict';
const $ = selector => document.querySelector(selector);
const files = [
 [1,'The Glass Conservatory','Nhà Kính Thủy Tinh','A rooftop launch gala. A locked greenhouse. One fatal scent.','Đêm tiệc ra mắt trên sân thượng. Nhà kính khóa trái. Một mùi hương chết người.'],
 [1,'Midnight Manifest','Chuyến Tàu Nửa Đêm','A journalist boards an overnight sleeper. Only his phone arrives.','Một nhà báo lên chuyến tàu đêm. Chỉ chiếc điện thoại về tới ga.'],
 [1,'The Silent Auction','Phiên Đấu Giá Im Lặng','A $4.2M painting. A forged pigment. A fatal cup of tea.','Bức họa 4,2 triệu đô. Lớp sơn giả mạo. Tách trà định mệnh.'],
 [1,'Dead Drop at Pier 9','Điểm Hẹn Bến Số 9','Ghost shipping ledgers. A severed catwalk rail. Two conspirators.','Sổ vận đơn ma. Lan can bị cắt. Hai kẻ đồng mưu.'],
 [1,'Dead Air','Sóng Im Lặng','A dead host takes a live request.','Người dẫn đã chết vẫn nhận yêu cầu trực tiếp.'],
 [1,'The White Line','Vệt Trắng','A climber vanishes on a closed route.','Nhà leo núi biến mất trên tuyến đã đóng.'],
 [1,'Paper Lanterns','Đèn Giấy','A portrait goes up in flames. Its owner is missing.','Bức chân dung cháy rụi. Chủ nhân mất tích.'],
 [1,'False Orbit','Quỹ Đạo Giả','A star appears beneath the horizon.','Một ngôi sao xuất hiện dưới đường chân trời.'],
 [1,'The Dry Bell','Chuông Cạn','A drowned diver’s suit holds no seawater.','Bộ đồ của thợ lặn chết đuối không có nước biển.'],
 [1,'Second Curtain','Sau Màn Nhung','The understudy bows twice, on opposite stages.','Diễn viên đóng thế cúi chào ở hai sân khấu.'],
 [2,'The Last Login','Lần Đăng Nhập Cuối','A missing reporter just logged in from a sealed arcade.','Một phóng viên mất tích vừa đăng nhập từ khu trò chơi bị niêm phong.'],
 [2,'Someone Else’s Key','Chìa Khóa Của Người Khác','The door opened with a key that was buried yesterday.','Cửa mở bằng chiếc chìa khóa đã được chôn hôm qua.'],
 [2,'Before Sunrise','Trước Bình Minh','The night ledger balances only until sunrise.','Sổ trực đêm chỉ cân đối đến lúc mặt trời mọc.'],
 [2,'Still Online','Vẫn Trực Tuyến','A dead woman is still answering her friends.','Người phụ nữ đã chết vẫn trả lời tin nhắn bạn bè.'],
 [2,'Black Orchid','Lan Đen','Every black orchid arrives one hour before a burglary.','Mỗi bông lan đen đến trước một vụ trộm đúng một giờ.'],
 [2,'The Final Delivery','Chuyến Giao Cuối','A courier vanished after delivering a parcel to himself.','Một người giao hàng biến mất sau khi giao bưu kiện cho chính mình.'],
 [2,'Your Voice, My Lie','Giọng Anh, Lời Tôi Nói Dối','A singer approved a payment during surgery.','Ca sĩ xác nhận chuyển tiền ngay trong lúc phẫu thuật.'],
 [2,'Perfect Alibi','Ngoại Phạm Hoàn Hảo','Five witnesses make the same spelling mistake.','Năm nhân chứng cùng viết sai một từ.'],
 [2,'Behind the Mask','Sau Lớp Mặt Nạ','Two fox masks enter the parade. Only one leaves.','Hai mặt nạ cáo vào đoàn diễu hành. Chỉ một chiếc rời đi.'],
 [2,'No Signal','Mất Tín Hiệu','A distress call came from a ridge with no signal.','Tín hiệu cầu cứu phát ra từ sống núi mất sóng.'],
 [2,'Room 407','Phòng 407','Room 407 orders breakfast. The hotel has three floors.','Phòng 407 gọi bữa sáng. Khách sạn chỉ có ba tầng.'],
 [2,'The Missing File','Hồ Sơ Biến Mất','An investigator and eleven files vanished together.','Một điều tra viên và mười một hồ sơ cùng biến mất.']
];
let vi = new URL(location.href).searchParams.get('lang') === 'vi';
let activeSeason = 'all';
const tr = (a,b) => vi ? b : a;
const panel = $('dialog');
const content = $('#content');
function renderFiles(){
 const list = files.map((entry,idx)=>({entry,idx})).filter(({entry})=>activeSeason==='all' || String(entry[0])===activeSeason);
 $('#files').innerHTML=list.map(({entry:[season,en,vn,desc,moTa],idx})=>{
   const id=String(idx+1).padStart(2,'0');
   const badge='SC—'+id+' / S0'+season+(idx===0?' / '+tr('FREE','MIỄN PHÍ'):'');
   return '<article class="file"><img loading="lazy" alt="" src="assets/case'+id+'_hero.jpg"><small>'+badge+'</small><h3>'+tr(en,vn)+'</h3><p>'+tr(desc,moTa)+'</p></article>';
 }).join('');
}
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
 $('.tape').textContent=tr('  ◆   SILENT CALL   //   22 CASE FILES   ◆   EVIDENCE   //   DO NOT CROSS  ','  ◆   SILENT CALL   //   22 HỒ SƠ VỤ ÁN   ◆   VẬT CHỨNG   //   KHÔNG PHẬN SỰ MIỄN VÀO  ').repeat(10);
 renderFiles();
}
$('#lang').onclick=()=>{
 vi=!vi;
 const url=new URL(location.href);
 if(vi) url.searchParams.set('lang','vi'); else url.searchParams.delete('lang');
 history.replaceState(null,'',url);
 localize();
};
document.querySelectorAll('.seasons button').forEach(btn=>{
 btn.onclick=()=>{
   activeSeason=btn.dataset.season;
   document.querySelectorAll('.seasons button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   renderFiles();
   $('#files').scrollTo({left:0,behavior:'instant'});
 };
});
localize();
function slide(dir){
 const rail=$('#files'),max=rail.scrollWidth-rail.clientWidth;
 const card=$('.file');
 if(!card || max<=0) return;
 const step=card.getBoundingClientRect().width+20;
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
   '<p>'+tr('Clara called for help halfway through the gap. Someone had access to the camera controls. Whose badge was used? The investigation continues across 22 cases on iOS and Android.','Clara gọi cầu cứu đúng giữa khoảng trống ghi hình. Ai đó đã truy cập hệ thống camera. Thẻ của ai được sử dụng? Hãy điều tra tiếp qua 22 vụ án trên iOS và Android.')+'</p>'+
   '<button class="primary" id="again">'+tr('Play again','Chơi lại')+'</button><button class="minor" id="browse">'+tr('Browse 22 cases','Xem 22 vụ án')+' →</button>';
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
