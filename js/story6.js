/* ===== LỜI THOẠI v12 =====  lính mới, lính học bài, trùm sang giai đoạn, lễ tân kể chuyện. Lam không nói, chỉ nghĩ */
Object.assign(BARK,{
 csat_doi:[['Đứng đó. Đưa anh cái phong bì, anh coi như chưa thấy gì.','dua'],['Giờ này còn đi đâu? Chuyện này nặng đấy. Nặng cỡ một cái phong bì.','dua']],
 csat_ok:[['Đi lẹ đi. Anh đang nghỉ giải lao.','dua'],['Anh có thấy ai đâu. Mắt anh dạo này kém lắm.','dua']],
 csat_gian:[['Không có hả? Vậy thì mời về đồn.','lanh'],['Chống người thi hành công vụ nhé!','lon']],
 khien:[['Giơ khiên lên! Đi sau lưng tao!','lon'],['Khiên vỡ rồi!','hoang']],
 xathu:[['Thấy nó rồi. Đứng yên nào.','tham'],['Trượt rồi. Đổi chỗ.','lanh']],
 dote:[['Tao chặt thịt mười năm rồi. Thêm một khúc nữa thôi.','lanh'],['Lại đây! Đừng có chạy!','lon']],
 yta:[['Dậy đi! Chưa chết mà!','lon'],['Yên, để tôi băng lại đã.','lon']],
 hoc_xu:[['Lại ném xu. Bài này cũ rồi.','dua'],['Đừng đi theo tiếng xu. Hôm trước có đứa đi rồi, có về đâu.','lanh']],
 hoc_co:[['Chọc thử bụi kia xem. Nó hay trốn mấy chỗ đó.','nghi']],
 hoc_sau:[['Nhớ ngó sau lưng. Nó toàn đi từ phía sau.','lanh']],
 capdoi:[['Đi theo tao. Đừng tách ra.','lanh'],['Từ giờ đi hai người một.','lanh']],
 cam9:[['Nó không nói câu nào. Ghê quá.','hoang'],['Ê! Trả lời đi chứ! Sao nó cứ im re vậy?','hoang']]});
/* trùm: hai câu khi sang giai đoạn hai và ba */
const TRB={keo:[['Tao đi giữa đám chìa này ba mươi năm rồi nhé!','lon'],['Khoá hết! Khoá luôn cả mày!','lon']],
 can:[['Chưa đủ cân! Cân lại!','lon'],['Hết đá rồi, lấy tao mà ướp!','lon']],
 ngan:[['Đổi bài. Bài này em không theo kịp đâu.','dua'],['Tắt nhạc. Chị nhảy chay cũng được.','lanh']],
 dau:[['Thiếu một chữ ký ạ! Ký lại từ đầu!','lon'],['Hồ sơ quá hạn! Huỷ! Huỷ hết!','lon']],
 vinh:[['Liều này hơi quá chỉ định một chút.','dua'],['Tôi bác sĩ mà! Tôi biết chỗ nào đau!','hoang']],
 neo:[['Tàu này chìm hai lần rồi. Tao vẫn nổi.','lanh'],['Nhổ neo! Nhổ hết!','lon']],
 trach:[['Mực! Dắt cả nhà mày ra đây!','lon'],['Thôi khỏi chó. Để tao cắn.','lanh']],
 nam:[['Cộng lại từ đầu nào. Cháu còn nợ chú nhiều lắm.','lanh'],['Trang cuối rồi. Chú không viết sai trang này đâu.','lanh']]};
for(const k in TRB)BARK[k+'_b']=[...BARK[k+'_b'],...TRB[k]];
Object.assign(META,{
 csat9:[['Cảnh sát đấy. Loại này nhận phong bì.|Có xuất hoá đơn không?','nghi'],['Đưa tiền xong nó còn chào mình. Lịch sự ghê.','dua'],['Hết tiền rồi. Chắc nó không nhận mì.','met']],
 hocdau:[['Đêm nay lính đội mũ sắt. Tại bạn toàn ngắm vào đầu đấy.','nghi']],
 hoclung:[['Bọn nó cứ ngoái lại sau lưng. Chắc nghe kể về mình rồi.','nghi']],
 hocxu:[['Nghe đâu lính được dặn là đừng nhặt xu nữa.|Phí tiền.','nghi']],
 hocco:[['Có đứa cầm gậy đi chọc bụi. Chỗ trốn của mình lộ rồi.','nghi']],
 hocon:[['Hôm trước mình ồn quá. Đêm nay họ mang cả khiên với cứu thương.','met']],
 hoccay:[['Lính bắt đầu hỏi tên nhau. Mặc đồ của họ không còn dễ nữa.','nghi']],
 khien9:[['Khiên to thế. Đạp một cái là hở ngay.','tinh']],xathu9:[['Vệt đỏ kia không phải đèn trang trí đâu.|Lăn đi!','tham']],dote9:[['Ông này chạy nhanh mà không biết phanh. Đứng sát tường thử xem.','dua']],yta9:[['Cô áo trắng đi vực dậy từng đứa kìa. Phiền thật.','met']]});
const S6B=['csat_doi','csat_ok','csat_gian','khien','xathu','dote','yta','hoc_xu','hoc_co','hoc_sau','capdoi','cam9'];
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{TRB,S6B});
/* ===== CÔ LỄ TÂN =====  mỗi lần về sảnh kể một câu. Kể dần chuyện cái giọng của Lam đi đâu */
FT.sanh=[
 [['dai','Chị về rồi ạ. Phòng chị em chưa kịp dọn, máu khó ra lắm.','tinh']],
 [['dai','Khách trước chị cũng đi một mình. Mà khách trước… cũng là chị.','tinh'],['lam','Thảo nào cái khăn tắm quen quen.','nghi']],
 [['dai','Em trực ca đêm bốn mươi bốn hôm rồi. Chưa thấy ai xuống ca.','met']],
 [['dai','Nếu chị thấy bóng mình đi trước thì đừng gọi. Nó tính sổ kỹ hơn chị.','tham'],['lam','Bóng tôi mà cũng đòi nợ à?|Nhà mình truyền thống mà.','dua']],
 [['dai','Giọng em nghe quen hả chị? Em nhặt được đấy. Ngay bến số ba.','tinh'],['lam','Nhặt được giọng. Chuyện này phải ngồi xuống mới nghe được.','nghi']],
 [['dai','Có đêm mưa, một cô bé đứng ngoài bến gọi mẹ tới sáng. Gọi tới lúc không còn tiếng nào nữa.','buon'],['lam','Tôi không nhớ mặt mẹ. Nhưng tôi nhớ đêm đó rát cổ.','buon']],
 [['dai','Cái tiếng đó trôi vào sảnh này. Em lau khô, xài tạm tới giờ.','am'],['lam','Giữ kỹ thế. Hồi bé tôi đâu có nói hay được như vậy.','am']],
 [['dai','Em trả lại chị thì em lấy gì mà nghe máy hả chị.','lung'],['lam','…Cứ xài đi. Nghe cô nói cũng vui tai.','am']],
 [['dai','Chị có muốn mượn lại một câu không? Một câu thôi, rồi trả em.','tinh'],['lam','Một câu thôi thì biết chọn câu nào.|Câu gọi món.','nghi']],
 [['dai','Dạ, em biết rồi. Chị quen im lặng. Im lặng cũng là một cách trả lời.','am'],['lam','Cả đời mới có người hiểu. Mà người đó đang xài giọng của tôi.','dua']],
 [['dai','Hôm nay có người gọi tới, hỏi chị ăn cơm chưa. Em bảo chị đang bận.','am'],['lam','Giọng đàn ông, hay dặn mua hành phải không?','buon']]];
FT.sanh2=[['dai','Dạ, chìa khoá của chị đây. Vẫn phòng cũ, vẫn chưa sửa cửa sổ.','tinh'],['dai','Hôm nay khách sạn vắng. Vắng người sống thôi ạ.','tham'],['dai','Chị nghỉ chút đi. Tầng trên họ còn đang lau sàn.','am'],['dai','Dạ, lần này chị đi xa hơn đấy ạ. Em có ghi lại.','tinh']];
Object.assign(META,{bong9:[['Kia là tôi à? Dáng đẹp phết.|Bắn đi rồi hẵng khen.','ngac']],am9:[['Món này có nợ kèm theo. Mà nợ thì tôi quen rồi.','dua']],tinh9:[['Nó vừa cựa quậy trong tay tôi. Bạn có thấy không?','ngac']],chuong9:[['Rung chuông gọi thêm khách. Đúng nghề của mình.','dua']]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{SANH:()=>[...FT.sanh.flat(),...FT.sanh2]});
