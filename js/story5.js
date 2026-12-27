/* ===== LỜI THOẠI THÊM: ba người chơi được trong khách sạn, và câu của Lam khi nồi sôi ===== */
const NVL={
 khoi:{chon:[['Chị Lam bảo tối nay em trực. Em có biết trực gì đâu.','dua']],
  vao:[['Em vào trước nhé. Bát để đấy, tối em rửa.','dua'],['Phòng này em từng dọn rồi. Bẩn lắm.','tinh']],
  giet:[['Xin lỗi anh. Dao mới mài.','tinh'],['Ở quán em chặt xương suốt.','dua']],
  tuyet:[['Mọi người đứng xa ra một chút nhé.','lanh'],['Cái này chị Lam không dạy em đâu.','dua']],
  trum:[['Người này có ăn chịu ở quán mình không nhỉ?','nghi']],xongtrum:[['Xong rồi. Chị ghi vào sổ giúp em.','dua']],
  qua:[['Cho em thật à? Em lấy đấy nhé.','am']],nga:[['Đừng kể chị Lam nghe vụ này.','met']]},
 ngan:{chon:[['Khách sạn của người ta mà cũng tới tay tôi dọn.','met']],
  vao:[['Nhẹ chân thôi. Sàn mới đánh bóng đấy.','lanh'],['Ai chọn cái thảm này thế?','nghi']],
  giet:[['Ngủ đi cưng. Sáng mai chị không gọi đâu.','dua'],['Đứng gần quá rồi.','lanh']],
  tuyet:[['Mời cả phòng một ly.','dua'],['Khép cửa lại giúp tôi.','lanh']],
  trum:[['Trông quen quen. Hình như còn nợ tôi hai chai.','nghi']],xongtrum:[['Dọn đi. Tính vào hoá đơn của họ.','lanh']],
  qua:[['Biết điều đấy.','dua']],nga:[['Sứt chỉ mất rồi. Làm lại từ đầu.','met']]},
 trach:{chon:[['Đi. Mực cũng đi.','lanh']],
  vao:[['Mực, ngửi đi. Người hay chuột?','tham'],['Đừng sủa. Để tao nói chuyện.','lanh']],
  giet:[['Ngoan. Nằm yên.','lanh'],['Mực, nhả ra. Bẩn.','dua']],
  tuyet:[['Ra hết đây nào, mấy đứa.','gat'],['Tới giờ cơm rồi.','lanh']],
  trum:[['Thằng này không thích chó. Nhìn là biết.','lanh']],xongtrum:[['Mực làm hết đấy. Tao chỉ đứng coi.','dua']],
  qua:[['Cất đi. Mực không ăn được giấy.','dua']],nga:[['Về thôi. Mực đói rồi.','met']]}};
Object.assign(META,{tuyet:[['Tô đặc biệt đây.','dua'],['Nước sôi, nước sôi. Tránh ra nào.','dua'],['Khách nào gọi trước thì ra trước nhé.','lanh']]});
const NVALL=()=>Object.entries(NVL).flatMap(([w,o])=>Object.values(o).flat().map(l=>[w,l[0],l[1]]));
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{NVALL});
