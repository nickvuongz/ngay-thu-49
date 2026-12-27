/* lời cho phần mới: chụp ảnh, học chiêu, đấu trùm liên hoàn, thử thách ngày, xem lại */
Object.assign(META,{
 chup:[['Chụp bên trái nhé. Bên phải là bên mất ngủ.','dua'],['Nhanh lên. Tôi nín thở nãy giờ rồi.','dua'],['Đẹp không? Nói dối cũng được.','dua']],
 hoc:[['Chiêu này không có trong sách nấu ăn.','dua'],['Học được rồi. Giờ chỉ thiếu người để thử.','lanh'],['Hết chiêu để học rồi. Còn thiếu mỗi giấc ngủ.','met']],
 tru:[['Tám người. Không ghế chờ, không lấy số.','lanh'],['Nửa đường rồi. Ai rót giúp tôi cốc nước.','met'],['Thua có một ván thôi. Đừng kể ai.','dua'],['Hết người rồi à? Tay vừa mới ấm.','dua']],
 ngay:[['Khách sạn này đổi luật mỗi ngày. Y như chủ nhà trọ của tôi.','dua'],['Ngày nào cũng tới. Chắc họ sắp thu tiền nước của tôi.','dua']],
 xem:[['Xem lại à? Đoạn tôi vấp thì tua giúp nhé.','dua'],['Lạ thật. Lúc đó tôi có thấy cái máy quay nào đâu.','nghi']]});
/* đồ vật trong màn, giấu xác, trốn tủ, đứt lìa, nồi nước trào */
Object.assign(META,{
 mt_dien:[['Hoá đơn tiền điện tháng này chắc cao lắm.','dua']],
 mt_be:[['Nín thở giỏi đấy. Chưa đủ giỏi thôi.','lanh']],
 mt_noi:[['Quán tôi không bao giờ dùng lại dầu cũ.','dua']],
 mt_cua:[['Đo hai lần, cắt một lần. Thợ mộc dặn vậy.','lanh']],
 mt_lo:[['Ấm chưa? Ngoài kia lạnh lắm.','lanh']],
 mt_tv:[['Chương trình tối nay hơi bạo lực.','dua']],
 mt_hoso:[['Xếp vào mục linh tinh.','lanh']],
 mt_moc:[['Áo khoác thì treo ở đây. Người cũng vậy.','lanh']],
 mt_quat:[['Nóng thì đứng gần quạt thôi. Đừng gần đến thế.','dua']],
 mt_thot:[['Tôi thái hành còn lâu hơn.','lanh']],
 giau:[['Ngủ trong đó nhé. Cần gì cứ gọi, tôi không nghe đâu.','dua'],['Bạn có thấy gì không? Tôi cũng không.','dua'],['Nhà cửa phải gọn gàng chứ.','dua']],
 tron:[['Chật quá. Bạn nhích qua bên kia một chút.','dua'],['Mùi long não. Y như hồi nhỏ chơi trốn tìm.','dua']],
 keo2:[['Vào đây ngồi chơi.','lanh']],
 lia:[['Anh làm rơi đồ kìa.','lanh'],['Cái này lắp lại được không nhỉ?','dua']],
 soi:[['Nồi nước trào rồi. Vặn nhỏ lửa giúp tôi.','dua'],['Đang ngon trớn. Đừng ai gọi điện nhé.','dua']]});
/* lính: thêm phản ứng; tường tự đổi chỗ, đồ mới */
Object.assign(BARK,{
 don:[['Nó hết đạn rồi! Xông lên!','lon'],['Đang thay đạn kìa! Áp vào!','lon']],
 mau:[['Máu à? Còn ướt.','nghi'],['Có vệt máu. Theo tao.','lanh']],
 chay:[['Tao đi gọi thêm người!','hoang'],['Một mình tao không xong đâu!','hoang']],
 xin:[['Khoan! Tôi bỏ súng rồi! Nhà tôi còn mẹ già!','hoang'],['Đừng bắn! Lương có ba đồng một đêm thôi mà!','hoang']],
 tuongdi:[['Ơ… tường vừa đi à?','ngac'],['Tối qua cửa ở bên này mà?','nghi']],
 uong:[['Nghỉ tí, làm ngụm trà đã.','am'],['Trà còn nóng. Ca này coi như tử tế.','am']],ngu:[['Ơ… sao buồn ngủ thế nhỉ…','met']],bung:[['Trà hôm nay… vị lạ lạ…','nghi']],dai:[['Đứa nào bật đài to thế?','nghi'],['Lại cái đài. Để tao tắt.','met']],tainan:[['Tai nạn à? Khổ, lại phải viết biên bản.','ngac'],['Đi đứng kiểu gì thế này? Gọi người dọn đi.','met']]});
Object.assign(META,{
 xin:[['Mẹ già thì về mà ăn cơm với mẹ.','lanh'],['Ba đồng? Bên kia trả năm đấy.','dua']]});
/* ===== NHỊP GIỮA MÀN =====  goi: chú Tư gọi bộ đàm (biết hơi nhiều), loa: trùm nói trên loa, tin: Lam tìm ra điều gì, ve: trùm mất bình tĩnh */
FT.nhip=[
 {goi:[['tu','Lam à? Chìa ở trong két, dãy cuối, bên trái. …Chú đoán thế.','dua'],['lam','Chú đoán giỏi thật.','lanh']],
  loa:[['keo','Alô, alô. Đứa nào cầm nhầm ổ khoá số chín thì trả đây. Tao không mắng.','dua'],['lam','Chìa của cả bến mà để mất ổ khoá. Giỏi.','dua']],
  tin:[['lam','Phiếu giao khoá đêm mười tám. Một ổ, cho cửa trước. Vậy cửa sau ai lo?','nghi']],
  ve:[['keo','Sao dãy sau im thế? Thôi chết. Khoá hết lại! Khoá cả cái cửa tao đang đứng!','hoang']]},
 {goi:[['tu','Kho lạnh đấy, mặc ấm vào cháu. Mà tránh cái cân ra, nó kẹp tay đau lắm.','am'],['lam','Chú bị kẹp rồi à?','nghi']],
  loa:[['can','Bà con chú ý, hôm nay cá thu giảm giá. Cô nào vào cửa sau thì không giảm.','dua'],['lam','Tôi cũng có định mua đâu.','dua']],
  tin:[['lam','Phiếu giao cháo cá, mỗi ngày một suất, bốn mươi bốn ngày liền. Chắc là cháo của tôi.','nghi']],
  ve:[['can','Ai tắt máy kho lạnh đấy? Cá của tao! Nguyên một xe cá của tao!','hoang']]},
 {goi:[['tu','Nhạc to thế chú nghe không rõ. Cháu tắt cái loa bên trái đi. …Chú đoán là có loa bên trái.','dua']],
  loa:[['ngan','Khách đang trốn trong hậu trường, mời ra sàn nhảy. Đi đôi giày đẹp thế mà trốn thì phí.','dua'],['lam','Máy quay nét thật. Thấy cả giày.','dua']],
  tin:[['lam','Mười giờ đêm mười tám có người gọi tới đây. Gọi từ buồng điện thoại trước cửa quán nhà tôi.','nghi']],
  ve:[['ngan','Thôi, hết giờ trốn tìm. Các em khoá cửa. Đèn mờ xuống cho chị, da chị dạo này khô.','lanh']]},
 {goi:[['tu','Kế toán hả? Nghề đó hiền lắm cháu. Ngồi cộng sổ cả ngày, hại được ai đâu.','am'],['lam','Để cháu hỏi thử xem.','lanh']],
  loa:[['dau','Thông báo. Khách không có phiếu hẹn vui lòng đứng yên, để được bắn theo thứ tự ạ.','tinh'],['lam','Tới để bị bắn cũng phải lấy số.','dua']],
  tin:[['lam','Tờ nào cũng viết sai tr với ch. Kiểu chữ này tôi thấy ở đâu rồi.','nghi']],
  ve:[['dau','Kho lưu trữ có người ạ? Thế ai ký biên bản có người ạ?','hoang']]},
 {goi:[['tu','Bác sĩ nào chẳng thế cháu. Chú khâu cho cháu mũi nào đẹp mũi nấy, có lấy tiền đâu. Có ghi sổ thôi.','dua']],
  loa:[['vinh','Mời bệnh nhân Lam về giường. Cô còn thiếu một mũi tiêm, với hai tháng viện phí.','dua'],['lam','Tôi có nằm viện ngày nào đâu.','nghi']],
  tin:[['lam','Giấy chứng tử của tôi. Ghi nặng bảy mươi cân. Cái này mới đáng trả thù.','dua']],
  ve:[['vinh','Ai mở cửa nhà xác đấy? Lạnh ra hết rồi! Mà… ra mấy người?','hoang']]},
 {goi:[['tu','Tàu nghiêng về bên phải đấy, đi khéo kẻo ngã. Ờ… thì tàu nào chẳng nghiêng.','dua'],['lam','Chú ở trên bờ mà cũng biết à?','nghi']],
  loa:[['neo','Thuyền trưởng thông báo. Tàu ta không có chuột. Đứa nào thấy chuột thì bắn.','lanh'],['lam','Con chuột này biết bắn lại.','dua']],
  tin:[['lam','Hòm ghi là muối. Muối gì mà có cả nòng, cả cò.','dua']],
  ve:[['neo','Đứa nào nghịch hầm hàng? Tàu nghiêng rồi! Không phải lỗi tao, ghi vào sổ đi!','hoang']]},
 {goi:[['tu','Khuya rồi đấy cháu. Hay thôi? Về ăn bát cháo đã, mai tính.','am'],['lam','Còn có một người nữa thôi chú.','met']],
  loa:[['trach','Mực, Mực, Mực. Có khách. Ăn từ từ thôi, kẻo nghẹn.','lanh'],['lam','Ba con chung một tên. Điểm danh chắc nhanh lắm.','dua']],
  tin:[['lam','Cái phao cứu sinh, còn dính rong. Ai bơi được từ ngoài kia vào tận đây?','nghi']],
  ve:[['trach','Chó im hết rồi. Tao ghét nhất lúc chó im.','tham']]},
 null,
 {goi:[['khoi','Chị ơi, em nghe thấy tiếng chị rồi. Em để phần mì đấy. Đừng bắn vội nhé.','am'],['lam','Có hành không?','lanh']],
  loa:[['nam','Cháu vào tới nhà trên rồi à? Bỏ giày ngoài cửa nhé, sàn chú mới lau.','am'],['lam','Đêm nào chú cũng biết tôi đang đứng ở đâu.','lanh']],
  tin:[['lam','Sổ cháo. Bốn mươi bốn trang. Từ trang ba mươi trở đi không ghi tiền nữa.','buon']],
  ve:[['nam','Thôi, sổ sắp khoá rồi. Cháu ra đây, chú cộng cho xong dòng cuối.','met']]}];
Object.assign(META,{
 tuong:[['Tường vừa đi đấy. Tôi thấy rồi, đừng giả vờ.','dua'],['Khách sạn này không cần kiến trúc sư. Nó tự đổi ý.','dua'],['Lúc nãy cửa ở bên này mà. Bạn nhớ giúp tôi với.','nghi']],
 mt_tuong:[['Đứng đâu không đứng, đứng đúng chỗ tường đi.','dua']],
 mt_ep:[['Mỏng hơn tờ khai của tôi rồi.','lanh']],
 mt_thangm:[['Cửa đang đóng, xin đừng cho đầu vào.','dua']],
 mt_giat:[['Vắt mạnh, không là.','lanh']],
 mt_xen:[['Tờ này cắt hơi lệch.','dua']],
 mt_rang:[['Máy nào cũng cần tra dầu.','lanh']],
 mt_xe:[['Nâng nhẹ thôi, hàng dễ vỡ.','dua']],
 mt_bep:[['Lửa to quá thì khê.','dua']],
 mt_dan:[['Bản này tôi chỉ biết đoạn kết.','lanh']],
 mt_phuy:[['Trên thùng có ghi chữ dễ cháy. Tôi có đọc đấy chứ.','dua']],
 mt_roi:[['Đứng dưới hàng treo là sai quy định rồi.','lanh']],
 mt_day:[['Đi đứng phải nhìn chân chứ.','lanh']],
 dau2:[['Mất đầu vì công việc. Có thật luôn.','dua']],
 bien2:[['Bạn chọn bộ này đấy nhé. Muỗi đốt tôi chứ có đốt bạn đâu.','dua'],['Ra biển thì đúng rồi. Ra bến cảng lúc nửa đêm thì hơi khác.','dua'],['Hỏi súng cất ở đâu à? Thôi, đừng hỏi.','dua']],
 lai9:[['Lần trước cửa không ở đây. Hay tôi nhớ nhầm?','nghi'],['Họ sửa lại nhà à? Nhanh thật.','dua']]});

/* kiểu Hitman: Lam nói với người chơi */
Object.assign(META,{hm_tra:[['Mời trà. Tôi không lấy tiền đâu.','dua']],hm_ngu:[['Ngủ ngon. Sáng mai nhức đầu tí thôi.','am']],hm_chuot:[['Trà này chát hơn mọi hôm nhỉ.','lanh']],hm_dai:[['Đài nhà ai mà hay thế.','dua']],hm_tn:[['Ai nhìn cũng bảo tai nạn. Bạn cũng thế nhé.','dua']],hm_khay:[['Khay này mang lên tận phòng. Phục vụ tốt thật.','dua']],hm_hoa:[['Cứ làm như đang bận. Không ai dám hỏi người đang bận.','tham']],hm_qm:[['Thấy đứa có chấm trắng trên đầu không? Nó nhớ mặt cả tổ đấy. Tránh nó ra.','tham']]});
