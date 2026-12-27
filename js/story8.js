/* ===== BỐN ĐÊM PHỤ NỮA: lời gọi, suy nghĩ, lời kết =====
 câu của tổng đài có kèm tiếng Anh để lồng tiếng */
const T8=[
[['dai','Dạ, chuyến tàu số 49 rời ga lúc không giờ. Trên đó có nguyên một toa giấy khai tử, còn để trống tên.','tinh',"Train forty-nine leaves at midnight. One whole carriage is full of death certificates. The names are still blank."],
 ['lam','Bao nhiêu tờ?','nghi'],
 ['dai','Dạ, đủ cho cả thành phố. Chị đi từ toa cuối lên đầu máy giúp em.','tinh',"Enough for the whole city. Start from the last carriage, please, and walk up to the engine."],
 ['lam','Tôi chưa mua vé.','dua'],
 ['dai','Dạ, qua toa nào chị cắt toa đó. Tới đầu máy thì không còn ai để soát vé nữa.','tinh',"Uncouple each carriage as you go. By the time you reach the engine, there'll be nobody left to check your ticket."]],
[['dai','Dạ, kho muối ngoài bờ biển đêm nay mất điện. Có mấy người đang mò mẫm tìm chị trong đó.','tinh',"The salt warehouse by the sea lost power tonight. A few men are feeling around in the dark, looking for you."],
 ['lam','Thì để họ mò. Tôi ở nhà.','dua'],
 ['dai','Dạ, trong kho có một người bị nhốt, mà sợ tối. Chị thắp giúp năm ngọn đèn thì người ta tự tìm được lối ra.','tinh',"There's someone locked in there who's afraid of the dark. Light five lamps, and they'll find their own way out."],
 ['lam','Thắp đèn thì cả đám kia cũng thấy tôi.','nghi'],
 ['dai','Dạ, đúng ạ. Nên thắp xong chị nhớ đứng chỗ khác.','tinh',"That's right. So light it, and then go stand somewhere else."]],
[['dai','Dạ, tiệm cầm đồ Kim Ngân còn giữ mấy món của người đã mất. Người nhà tới xin hoài mà không được.','tinh',"The Kim Ngan pawnshop is still holding things that belong to the dead. Their families keep asking. The answer is always no."],
 ['lam','Món nào là của ai?','nghi'],
 ['dai','Dạ, món nào buộc vải đỏ là phải trả. Chị lấy được bao nhiêu hay bấy nhiêu.','tinh',"Anything tied with red cloth has to go back. Take as many as you can."],
 ['lam','Có nặng không?','nghi'],
 ['dai','Dạ, có ạ. Lấy nhiều thì đi chậm, mà đi chậm thì dễ gặp người quen. Cái đó tuỳ chị.','tinh',"Yes, they are. The more you carry, the slower you walk. And slow walkers run into people. That part is up to you."]],
[['dai','Dạ, nhà tắm hơi Thanh Thuỷ tối nay có cuộc họp. Vào đó ai cũng phải gửi súng ngoài cửa.','tinh',"There's a meeting at the bathhouse tonight. Everyone has to leave their guns at the door."],
 ['lam','Kể cả tôi?','nghi'],
 ['dai','Dạ, kể cả chị. Nhưng dưới bếp còn cái chảo gang, chưa ai nói đó là vũ khí.','tinh',"Even you. But there's a cast iron pan in the kitchen. Nobody ever said that counts as a weapon."],
 ['lam','Bao nhiêu người?','lanh'],
 ['dai','Dạ, em đếm tới hai mươi thì hơi nước mờ hết kính, nên em thôi.','tinh',"I counted up to twenty. Then the glass steamed over, so I stopped."]]];
FT.call[5]=T8[0].map(l=>l.slice(0,3));FT.call[6]=T8[1].map(l=>l.slice(0,3));FT.call[7]=T8[2].map(l=>l.slice(0,3));FT.call[8]=T8[3].map(l=>l.slice(0,3));
Object.assign(META,{
 tau:[['Tàu chạy êm ghê. Chắc tại đường ray cũng ngại làm phiền người đã mất.','dua'],['Vào hầm là tối om. Tối thì ai cũng như ai.','tham'],['Tạm biệt toa đó nhé. Nhớ đánh răng.','dua'],['Phanh ở đâu? À, cái cần to nhất. Lúc nào cũng là cái to nhất.','dua']],
 den:[['Tối quá. Bạn có thấy tôi không? Tôi thì không.','dua'],['Một ngọn. Giờ thì đi chỗ khác đứng.','tham'],['Đủ đèn rồi. Người kia chắc cũng thấy cửa.','am']],
 ket:[['Lấy một món thôi. Hoặc hai. Để xem.','dua'],['Bắt đầu nặng rồi đấy. Tôi nói vai tôi, không nói bạn.','met'],['Ra được rồi. Mà còn món kia nữa kìa.','nghi']],
 bo:[['Hai mươi người, một cái chảo. Chảo hơi thiệt.','dua'],['Tắm hơi mà ai cũng mặc nguyên quần áo. Lạ thật.','nghi'],['Xong. Người thì sạch, sàn thì không.','dua']]});
const THOAI8=()=>T8.flat().filter(l=>l[3]).map(l=>[l[0],l[1],l[3],l[2]]);
/* lính lúc rảnh, nói một mình */
const RANH=[['g0','Điếu cuối. Câu này tôi nói ba năm rồi.','Last one. Been saying that for three years.','dua','hut'],['g1','Ca đêm mà không ai nhớ mang cà phê.','Night shift, and nobody brought coffee.','met','ngap'],['g2','Một, hai, một. Thầy mà thấy chắc thầy khóc.',"One, two, one. If my coach saw this, he'd cry.",'dua','dam'],['g0','Đồng hồ này chạy nhanh hơn lương của tôi.','This watch runs faster than my pay.','dua','gio'],['g1','Con chuột đó to bằng con mèo nhà mình.',"That rat is bigger than my cat.",'ngac','chuot'],['g2','Đàn chim này ra vào tự do hơn cả mình.','Those birds come and go more freely than I do.','dua','chim']];
const TH8=()=>[...THOAI8(),...RANH.map(r=>[r[0],r[1],r[2],r[3]])];
