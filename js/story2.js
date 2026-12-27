/* ===== PHẦN HAI CỦA CÂU CHUYỆN: những cuộc gọi, đêm phụ, khách sạn không có trong lịch ===== */
WHO.dai='Tổng đài';WHO.batu='Bà Tư';WHO.chin='Ông Chín';
/* mỗi cuộc gọi mở ra một đêm phụ. [ai, câu, sắc thái] */
FT.call=[
[['dai','Dạ, tổng đài chăm sóc khách hàng đã mất xin nghe.','tinh'],
['lam','Tôi có gọi đâu. Điện thoại này còn chưa cắm dây mà.','nghi'],
['dai','Dạ, bên em gọi ạ. Chị cứ nghĩ thôi, bên em nghe rõ lắm. Hồ sơ của chị để nhầm ngăn, phiền chị tự vào nhà lưu trữ lấy giúp.','tinh'],
['dai','Trong đó toàn bác bảo vệ già, không ai làm gì sai. Chị đừng đụng vào bác nào nhé.','tinh'],
['lam','Không đụng ai, không ai thấy. Tôi đi lấy giấy khai tử của mình mà như đi ăn trộm.','dua']],
[['dai','Dạ, em lại phiền chị. Dưới hầm rạp Hải Âu đêm nay có mấy người đang cá với nhau.','tinh'],
['lam','Họ cá thì kệ họ. Liên quan gì tôi?','lanh'],
['dai','Dạ, họ cá xem chị sống được tới đêm thứ mấy. Tiền đang dồn hết vào đêm nay.','tinh'],
['lam','Có ai đặt cửa tôi thắng không?','nghi'],
['dai','Dạ, có một người. Không để tên, chỉ biết là đang cầm máy.','tinh'],
['dai','Dưới đó một phát là xong, chị cũng thế mà họ cũng thế. Ngã thì cứ đứng dậy, bên em không tính phí.','tinh']],
[['dai','Dạ, tối nay nhà hàng Thiên Hương có đám cưới. Chị có tên trong danh sách khách mời.','tinh'],
['lam','Chết rồi mà vẫn phải đi đám cưới à?','met'],
['dai','Dạ, phong bì bên em lo. Người chị cần gặp là ông Chín, chuyên bán chữ ký cho người ta.','tinh'],
['dai','Chị cứ đi thẳng lưng. Ở đám cưới, ai lom khom mới bị để ý.','tinh'],
['lam','Thế tôi có được ăn cỗ không?','dua'],
['dai','Dạ, cái đó tuỳ người đang cầm máy ạ.','tinh']],
[['dai','Dạ, bến số ba có bà cụ ngày nào cũng gọi lên hỏi chồng.','tinh'],
['dai','Đêm nay có ba xe người tới trả lời bà ấy.','lanh'],
['lam','Bên cô không làm gì được à?','gat'],
['dai','Dạ, bên em chỉ chăm sóc người đã mất. Bà cụ thì chưa. Nên em mới gọi chị.','tinh'],
['lam','…Đọc địa chỉ đi.','lanh']],
[['dai','Dạ, chị được tặng một đêm ở khách sạn Hải Âu. Bảy tầng, không tầng nào giống tầng nào.','tinh'],
['lam','Đêm nào? Tôi còn có mấy đêm thôi.','nghi'],
['dai','Dạ, đêm này không có trong lịch. Ngã ở tầng nào thì xuống lại sảnh, đồ nhặt được bên em xin giữ.','tinh'],
['lam','Khách sạn kiểu gì thế?','nghi'],
['dai','Dạ, kiểu đi hoài không hết ạ.','tinh']]];
/* sảnh tầng thượng */
FT.letan=[['dai','Dạ, chúc mừng chị đã lên tới nơi. Chị là người đầu tiên. Trong đêm nay thôi ạ.','tinh'],
['lam','Khoan. Sao cô lại có mặt của tôi?','ngac'],
['dai','Dạ, chị để quên ở sảnh từ lần trước ạ. Cả giọng nữa.','tinh'],
['lam','Mấy cuộc gọi đó là cô nghĩ ra à?','gat'],
['dai','Dạ không. Em chỉ đọc lại thôi. Người ta bấm thì em gọi.','tinh'],
['lam','Ai bấm?','lanh'],
['dai','Dạ, người đang cầm máy ạ. Chị quay ra mà hỏi.','tham'],
['lam','…Là bạn à?','ngac'],
['lam','Tôi cứ tưởng mình đi báo thù. Hoá ra tôi đi theo ngón tay của bạn.','buon']];
FT.cup=['lam','Cảm ơn nhé. Lần đầu tiên có người dừng lại hỏi tôi muốn gì.','am'];
FT.giu=['lam','Biết ngay mà. Thôi, đi tiếp. Có bạn quen rồi, đi một mình lại buồn.','dua'];
Object.assign(META,{
bi:[['Bác ấy thấy rồi. Thôi, coi như chưa có gì nhé.','dua'],['Vừa bị bảo vệ mắng. Ở tuổi này rồi đấy.','met'],['Lần này bạn để ý cái đèn pin hộ tôi.','tinh']],
moc:[['Cháu mượn tí rồi cháu trả.','tham']],
hoso:[['Ngày mất của tôi ghi trước hôm cháy một ngày. Giờ tôi mới biết mình bị đặt hàng trước.','lanh']],
quet:[['Một phát là đi đấy. Nhìn trước rồi hẵng đạp cửa.','tinh'],['Đứng dậy. Ván nữa.','lanh'],['Suýt. Rất suýt.','met'],['Bạn bấm chậm hay tôi chết nhanh?','nghi'],['Hết người rồi. Tự nhiên im quá nhỉ.','buon']],
tra:[['Đi thẳng lưng, mặt tỉnh. Giống hệt đi ăn cỗ.','tham'],['Nó nhìn tôi kìa. Đừng khom, đừng rút súng.','tham'],['Xong việc. Đi ra như chưa có gì. Tiếc mâm cỗ thật.','dua']],
thu:[['Họ tới đấy. Bạn trông lưng cho tôi nhé.','lanh'],['Còn nữa đấy. Nhặt đạn đi.','gat'],['Im rồi. Bà cụ ngủ mất từ lúc nào kìa.','am']],
ks:[['Tầng nào cũng giống một chỗ tôi từng đánh nhau. Khách sạn này tiết kiệm thật.','dua'],['Bùa nào cũng có cái giá của nó. Bạn chọn đi, tôi chịu.','dua'],['Lại về sảnh. Đồ thì họ giữ hết rồi.','met'],['Tầng này không được để ai thấy. Tôi nghĩ nhỏ thôi đấy.','tham'],['Tầng này thì khỏi giữ ý.','lanh'],['Thang máy đang xuống. Ráng giữ một phút.','gat'],['Người giấy à? Đốt là xong chứ gì.','lanh'],['Lên tới đây rồi mà bạn vẫn chưa buồn ngủ à?','am']],
dap:[['Cái này tôi học từ hồi đạp xe đi giao mì.','dua']],
cua:[['Cửa này nợ tôi.','lanh']],
chup:[['Cho mượn tí nhé.','dua']],
nem:[['Hết đạn thì ném. Hơi đắt, nhưng mà vui.','dua']],
mau:[['Áo này coi như xong. Bạn biết giặt máu không?','met'],['Toàn máu người khác thôi. Tôi thề.','dua']],
bimat:[['Bảy lần. Bạn rảnh thật đấy. …Thôi được, tôi mở tủ.','dua'],['Mặc thế này đi báo thù thì hơi phí. Nhưng mà đẹp.','dua']],
tuoi:[['Đủ tuổi chưa đấy? Tôi hỏi thật.','nghi']],
goi:[['Điện thoại reo kìa. Tôi nghe thì được, trả lời thì chịu. Bạn nghe đi.','dua']]});
Object.assign(META.mac,{dahoi:['Đầm dạ hội. Đi báo thù mà như đi nhận giải.','dua'],lua:['Hở lưng thế này, trúng gió còn chết trước trúng đạn.','dua'],bo2:['Da bó thế này, bạn thở hộ tôi một nửa nhé.','met']});
/* bảo vệ già, khách dự cưới, bà Tư */
Object.assign(BARK,{bv_see:[['Ai đấy? Mèo à?','nghi'],['Lại chuột rồi.','met']],bv_noise:[['Cái gì rơi thế nhỉ?','nghi'],['Có ai ở đấy không?','nghi']],bv_spot:[['Này cô kia! Đứng lại!','lon'],['Ối giời ơi! Trộm!','hoang']],bv_clear:[['Chắc gió thôi. Già rồi, nghe linh tinh.','met'],['Không có ai. Về pha ấm trà.','tinh']],
batu_b:[['Ai đấy? Ông nó về đấy à?','nghi'],['Cô ngồi đây uống nước đã. Ngoài kia ồn quá.','am']],
chin_b:[['Chữ ký hả? Ba trăm. Ký thay người chết thì năm trăm.','tinh']],
tiec:[['Cô dâu đâu rồi nhỉ?','tinh'],['Ăn đi, mất tiền rồi mà.','dua'],['Ai mời cái nhà ông kia thế?','tham'],['Hai họ nâng ly nào!','lon']]});
/* tờ giấy trong nhà lưu trữ */
const HOSO={k:'may',t:'Phiếu đặt trước, bản chính',b:'Họ tên: Lam. Tuổi: 27.\nNghề nghiệp: nấu mì.\nNgày mất: trước hôm cháy một ngày.\n\nNgười đặt: (để trống)\nNgười xác nhận: ông Chín, ba trăm đồng một chữ.\nNgười nhận cuộc gọi: người đang cầm máy.\n\nGhi chú: khách này hay đứng dậy. Đề nghị giữ hồ xơ ở ngăn dễ lấy.',s:'Phòng Kế toán'};
/* ===== LÁ BÙA ===== cộng dồn được, lá nào cũng có mặt trái. [tên, được, mất, cho] */
const BUA={
mat:['Mắt mèo','Trong tối, lính nhìn gần hơn một phần ba','Ngoài sáng, lính nhìn xa hơn một chút'],
got:['Gót sắt','Đạp ai vào tường là người đó nằm luôn','Bước chân nặng hơn'],
mau:['Máu gọi máu','Kết liễu một người thì thêm một nén nhang','Bánh mì hết tác dụng'],
tay:['Nương tay','Cứ hai người ngất thì thêm một nén nhang','Súng yếu đi một phần ba'],
dan:['Túi không đáy','Nhặt được gấp đôi đạn','Nạp đạn chậm hẳn'],
xu:['Xu quay về','Xu ném xong tự về túi','Chỉ mang được hai đồng'],
lua:['Áo lụa','Lăn xong thì hơn một giây không ai thấy','Lăn xong phải nghỉ lâu hơn'],
giay:['Thân giấy','Chết thì đứng dậy được một lần','Bớt một nén nhang tối đa'],
voi:['Chân vội','Chạy nhanh hơn hẳn','Tiếng chân vang xa hơn'],
phao:['Pháo giấy','Kẻ bị giết nổ pháo, ai đứng gần đều choáng','Nổ thì cả tầng nghe thấy'],
tien:['Mùi tiền','Tiền kiếm được gấp đôi','Mỗi tầng thêm hai lính'],
phep:['Nhang cháy ngược','Mỗi tầng dùng phép thêm một lần','Đầu mỗi tầng mất một nén nhang'],
dau:['Viên đầu tiên','Viên đầu mỗi băng đạn mạnh gấp ba','Băng đạn ngắn đi một phần tư'],
cho:['Bạn của chó','Chó không cắn, không sủa','Áo đầy lông: lính ngửi thấy nhanh hơn chút']};
/* phép: mỗi tầng dùng một lần */
const PHEP={ngung:['Nín thở','Mọi thứ gần như đứng lại trong bốn giây','ngưng'],den:['Tắt đèn','Cả tầng tối đen trong mười giây','tối'],giay:['Người giấy','Đốt một hình nhân, lính kéo nhau tới xem','giấy']};
const ALLV2=()=>[...FT.call.flat(),...FT.letan,FT.cup,FT.giu,...(FT.nhip||[]).flatMap(o=>o?Object.values(o).flat():[])];
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{ALLV2,BUA,PHEP});
