/* ===== THOẠI CỦA THÙ CŨ, LÍNH CÃI NHAU, LÍNH VỚI MÈO =====
 mỗi câu: [tiếng Việt, tiếng Anh để đọc, sắc thái] */
const THT=[
{lung:['Trời trở gió là cổ tao kêu lục cục. Tại mày đó.',"Every time it rains, my neck clicks. That's you.",'lanh'],
 sung:['Lệch tim đúng chừng này. Tao lấy thước đo rồi.','You missed my heart by this much. I measured it.','lanh'],
 da:['Cú đá đó tao vẫn còn mơ thấy. Mơ không vui.',"That kick? I still dream about it. It's not a good dream.",'dua'],
 vat:['Từ hôm đó tao không dám lại gần đồ điện. Quạt cũng không.',"I don't go near appliances anymore. Not even a fan.",'dua'],
 giet:['Ủa. Bữa trước tao giết mày rồi mà?',"Wait. Didn't I kill you already?",'ngac'],
 len:['Sống sót qua mày, họ cho tao lên chức. Lương vẫn vậy.','I survived you, so they promoted me. Same pay.','dua'],
 nga:['Lại nữa hả...','Oh, not again...','met'],chet:['Nói với vợ tao... thôi, tao chưa có vợ.',"Tell my wife... never mind. I don't have one.",'yeu'],thang:['Đó. Có tập là có khác.','See? I told you. Practice pays off.','lanh']},
{lung:['Vòng cổ sắt, nguyên tháng lương của tui đó. Bóp thử coi.',"Iron collar. Cost me a whole month's pay. Go ahead, squeeze.",'dua'],
 sung:['Nay tui mặc hai lớp áo giáp. Nóng, mà còn sống.',"Two vests tonight. I'm sweating, but I'm alive.",'dua'],
 da:['Nay tui đi giày đế cao su. Đá nữa đi.','Rubber soles tonight. Go on, kick me again.','dua'],
 vat:['Tui xin đổi qua chỗ không có đồ đạc. Họ không cho.','I asked for a post with no furniture. They said no.','dua'],
 giet:['Tui kể cả xóm là hạ được cô rồi. Đừng làm tui quê.',"I told the whole street I got you. Don't make me a liar.",'dua'],
 len:['Giờ tui là tổ trưởng. Tổ có mình tui.',"I'm a team leader now. It's a team of one.",'dua'],
 nga:['Khoan. Để tui nằm xuống cho đàng hoàng.','Hold on. Let me lie down properly.','met'],chet:['Còn nguyên hộp cơm... trong tủ...',"There's a whole lunch... still in my locker...",'yeu'],thang:['Trời ơi, thắng thiệt hả?','Oh my god. Did I actually win?','ngac']},
{lung:['Lần trước cô tới từ sau lưng. Lần này tôi mua gương.','Last time you came from behind. So I bought a mirror.','lanh'],
 sung:['Bác sĩ gắp ra hai viên. Viên thứ ba ông ấy giữ làm kỷ niệm.','The doctor found two bullets. He kept the third as a souvenir.','lanh'],
 da:['Răng này là răng giả. Cảm ơn cô.','This tooth is fake. Thank you for that.','lanh'],
 vat:['Tôi vẫn còn mùi khét. Vợ tôi hỏi hoài.','I still smell burnt. My wife keeps asking.','dua'],
 giet:['Người ta đồn cô chết rồi. Tôi là người ta đó.',"They said you were dead. I'm the one who said it.",'lanh'],
 len:['Tôi nộp đơn xin nghỉ. Họ thăng chức cho tôi.','I handed in my notice. They promoted me.','dua'],
 nga:['Ghi vào sổ đi. Lần thứ mấy rồi.',"Write it down. I've lost count.",'met'],chet:['Cuối cùng... cũng được nghỉ phép.','Finally... some time off.','yeu'],thang:['Tôi sẽ ghi vào báo cáo.',"I'll put it in the report.",'lanh']}];
/* cãi nhau: giọng lần lượt là g0, g1 */
const CAIT=[[['Ai ăn hộp cơm của tao?','Who ate my lunch?','gat'],['Hộp cơm nào?','What lunch?','dua'],['Hộp có dán tên tao đó!','The one with my name on it!','gat'],['Tao tưởng đó là nhãn hiệu.','I thought that was the brand.','dua']],
 [['Mày còn nợ tao hai trăm.','You still owe me two hundred.','gat'],['Tháng trước tao trả rồi.','I paid you last month.','dua'],['Trả cho ai?','Paid who?','gat'],['Cho người giống mày.','Somebody who looks like you.','dua']]];
const MEOT=[['Ơ, mèo. Lại đây nào.','Oh, a cat. Come here, you.','dua'],['Ai là cục bông của chú? Là mày đó.',"Who's my little fluffball? You are.",'dua'],['Mày không thấy gì hết, nghe chưa?',"You didn't see anything, okay?",'tham']];
const BCT={dien:['Mất điện rồi. Ai đụng vào cầu dao đó?',"Power's out. Who touched the breaker?",'gat'],xe:['Xe rau tới cổng rồi. Ai rảnh ra khiêng đi.',"Vegetable truck's here. Somebody go unload it.",'radio'],dt:['Điện thoại reo kìa. Ai bắt máy đi.',"Phone's ringing. Somebody get it.",'gat'],dt2:['Không phải ca của tôi.',"Not on my shift.",'dua']};
const THOAI7=()=>{const o=[];THT.forEach((T,i)=>{for(const k in T)o.push(['thu'+i,...T[k]])});for(const C of CAIT)C.forEach((c,i)=>o.push(['g'+(i&1),...c]));MEOT.forEach((c,i)=>o.push(['g'+i,...c]));o.push(['g2',...BCT.dien],['g0',...BCT.xe],['g1',...BCT.dt],['g2',...BCT.dt2]);return o};
